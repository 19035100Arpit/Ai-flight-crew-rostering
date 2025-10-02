import os
import requests
import json
from typing import List, Dict, Any
import pandas as pd
 
class LLMService:
    def __init__(self, api_key: str = None, model: str = "groq-llama"):
        self.api_key = api_key or os.getenv("GROQ_API_KEY")
        self.model = model
        self.base_url = "https://api.groq.com/openai/v1/chat/completions"
   
    def get_replacement_suggestions(self,
                                  disrupted_crew_id: str,
                                  flight_id: str,
                                  available_crew: List[Dict],
                                  flight_details: Dict,
                                  current_roster: pd.DataFrame) -> List[Dict]:
        """
        Get AI-powered replacement suggestions using Groq API
        """
        try:
            # Prepare context for the LLM
            context = self._prepare_llm_context(disrupted_crew_id, flight_id, available_crew, flight_details, current_roster)
           
            # Create prompt for the LLM
            prompt = self._create_replacement_prompt(context)
           
            # Call Groq API
            response = self._call_groq_api(prompt)
           
            # Parse and return suggestions
            return self._parse_llm_response(response, available_crew)
           
        except Exception as e:
            print(f"Error in LLM service: {e}")
            # Fallback to rule-based suggestions
            return self._get_rule_based_suggestions(available_crew, flight_details)
   
    def _prepare_llm_context(self, crew_id, flight_id, available_crew, flight_details, roster):
        """Prepare context for the LLM"""
        # Get disrupted crew details
        disrupted_crew = next((crew for crew in available_crew if crew['crew_id'] == crew_id), {})
       
        # Get current duty hours for available crew
        crew_duty_hours = {}
        if roster is not None:
            for crew_member in available_crew:
                crew_assignments = roster[roster['crew_id'] == crew_member['crew_id']]
                crew_duty_hours[crew_member['crew_id']] = crew_assignments['duty_hours'].sum()
       
        return {
            "disrupted_crew": disrupted_crew,
            "flight_details": flight_details,
            "available_crew": available_crew,
            "crew_duty_hours": crew_duty_hours,
            "total_available": len(available_crew)
        }
   
    def _create_replacement_prompt(self, context):
        """Create prompt for replacement suggestions"""
        prompt = f"""
        You are an airline operations expert helping with crew disruption management.
       
        DISRUPTION DETAILS:
        - Disrupted Crew ID: {context['disrupted_crew'].get('crew_id', 'Unknown')}
        - Crew Role: {context['disrupted_crew'].get('role', 'Unknown')}
        - Flight: {context['flight_details'].get('flight_id', 'Unknown')}
        - Aircraft: {context['flight_details'].get('aircraft_type', 'Unknown')}
        - Origin: {context['flight_details'].get('origin', 'Unknown')}
       
        AVAILABLE REPLACEMENT CREW: {context['total_available']} crew members available
       
        Please analyze the available crew and suggest the top 3 most suitable replacements considering:
        1. Aircraft qualifications match
        2. Base compatibility (prefer same base)
        3. Current duty hours (lower is better)
        4. Role compatibility
        5. Overall experience and rank
       
        Return your analysis in JSON format with:
        - ranked_suggestions: list of crew IDs in order of suitability
        - reasoning: brief explanation for each recommendation
        - confidence_score: 0-100 for each suggestion
       
        Focus on operational efficiency and compliance with aviation regulations.
        """
        return prompt
   
    def _call_groq_api(self, prompt):
        """Call Groq API"""
        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json"
        }
       
        payload = {
            "model": self.model,
            "messages": [
                {
                    "role": "system",
                    "content": "You are an expert airline operations manager specializing in crew scheduling and disruption management."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            "temperature": 0.3,
            "max_tokens": 1000
        }
       
        response = requests.post(self.base_url, headers=headers, json=payload)
        response.raise_for_status()
        return response.json()
   
    def _parse_llm_response(self, response, available_crew):
        """Parse LLM response and enrich with crew details"""
        try:
            content = response['choices'][0]['message']['content']
            suggestions = json.loads(content)
           
            # Enrich suggestions with crew details
            enriched_suggestions = []
            for crew_id in suggestions.get('ranked_suggestions', []):
                crew_details = next((crew for crew in available_crew if crew['crew_id'] == crew_id), None)
                if crew_details:
                    enriched_suggestions.append({
                        **crew_details,
                        "reasoning": suggestions.get('reasoning', {}).get(crew_id, ''),
                        "confidence_score": suggestions.get('confidence_score', {}).get(crew_id, 0)
                    })
           
            return enriched_suggestions
           
        except (json.JSONDecodeError, KeyError) as e:
            print(f"Error parsing LLM response: {e}")
            return self._get_rule_based_suggestions(available_crew, {})
   
    def _get_rule_based_suggestions(self, available_crew, flight_details):
        """Fallback rule-based suggestions"""
        suggestions = []
       
        for crew in available_crew:
            score = 0
           
            # Base matching
            if crew.get('base') == flight_details.get('origin'):
                score += 30
           
            # Aircraft qualifications
            if (crew.get('role') in ['Captain', 'First Officer'] and
                flight_details.get('aircraft_type') in crew.get('qualifications', '').split('|')):
                score += 40
           
            # Role compatibility
            if crew.get('role') in ['Captain', 'First Officer', 'Senior Crew']:
                score += 20
           
            # Experience (higher rank = better)
            if crew.get('rank'):
                rank_score = int(crew.get('rank', '0')[1:]) * 2
                score += rank_score
           
            suggestions.append({
                **crew,
                "confidence_score": min(score, 100),
                "reasoning": f"Rule-based match: Base={crew.get('base')}, Qualifications={crew.get('qualifications')}"
            })
       
        # Sort by confidence score
        suggestions.sort(key=lambda x: x['confidence_score'], reverse=True)
        return suggestions[:5]  # Return top 5
 