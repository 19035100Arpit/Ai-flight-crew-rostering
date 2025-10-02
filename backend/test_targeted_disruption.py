#!/usr/bin/env python3
"""
Test script for targeted disruption handling
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from core.data_loader import DataLoader
from core.rule_engine import RuleEngine
from core.optimizer import GeneticOptimizer
import pandas as pd

def test_targeted_disruption():
    """Test the targeted disruption functionality"""
    print("🧪 Testing Targeted Disruption Handler")
    print("=" * 50)
    
    # Initialize components
    data_loader = DataLoader()
    data_loader.load_all_data(
        "data/input/flights.csv",
        "data/input/crew.csv", 
        "data/input/preferences.csv",
        "data/input/dgca_rules.csv",
        "data/input/historical_rosters.csv"
    )
    
    rule_engine = RuleEngine(data_loader)
    optimizer = GeneticOptimizer(data_loader, rule_engine)
    
    # Generate initial roster
    print("📋 Generating initial roster...")
    initial_roster = optimizer.generate_random_roster()
    
    if initial_roster is None or initial_roster.empty:
        print("❌ Failed to generate initial roster")
        return False
    
    print(f"✅ Generated roster with {len(initial_roster)} assignments")
    print(f"   Covered flights: {initial_roster['flight_id'].nunique()}")
    print(f"   Crew utilized: {initial_roster['crew_id'].nunique()}")
    
    # Find a sample flight with crew assignments
    sample_flight = initial_roster['flight_id'].iloc[0]
    sample_assignments = initial_roster[initial_roster['flight_id'] == sample_flight]
    sample_crew = sample_assignments['crew_id'].iloc[0]
    sample_role = sample_assignments[sample_assignments['crew_id'] == sample_crew]['role'].iloc[0]
    
    print(f"\n🎯 Testing disruption scenario:")
    print(f"   Flight: {sample_flight}")
    print(f"   Unavailable crew: {sample_crew} ({sample_role})")
    
    # Store original roster for comparison
    original_roster = initial_roster.copy()
    original_assignments_count = len(original_roster)
    original_flight_assignments = len(sample_assignments)
    
    # Test targeted disruption
    print(f"\n🔄 Simulating targeted disruption...")
    updated_roster, recovery_score = optimizer.handle_targeted_disruption(
        original_roster, sample_crew, sample_flight
    )
    
    if updated_roster is None:
        print("❌ Disruption handling failed")
        return False
    
    # Verify results
    print(f"\n📊 Results Analysis:")
    print(f"   Recovery Score: {recovery_score}")
    print(f"   Original assignments: {original_assignments_count}")
    print(f"   Updated assignments: {len(updated_roster)}")
    
    # Check that only the affected flight was modified
    other_flights_unchanged = True
    for flight_id in original_roster['flight_id'].unique():
        if flight_id == sample_flight:
            continue
            
        original_flight_data = original_roster[original_roster['flight_id'] == flight_id]
        updated_flight_data = updated_roster[updated_roster['flight_id'] == flight_id]
        
        if not original_flight_data.equals(updated_flight_data):
            other_flights_unchanged = False
            print(f"   ⚠️  Flight {flight_id} was modified (should be unchanged)")
            break
    
    if other_flights_unchanged:
        print(f"   ✅ All other flights remain unchanged")
    else:
        print(f"   ❌ Some other flights were modified (not targeted)")
    
    # Check the affected flight
    updated_flight_assignments = updated_roster[updated_roster['flight_id'] == sample_flight]
    print(f"   Original flight assignments: {original_flight_assignments}")
    print(f"   Updated flight assignments: {len(updated_flight_assignments)}")
    
    # Check if unavailable crew was removed
    unavailable_crew_removed = sample_crew not in updated_flight_assignments['crew_id'].values
    print(f"   Unavailable crew removed: {'✅' if unavailable_crew_removed else '❌'}")
    
    # Check if replacement was found
    if len(updated_flight_assignments) >= original_flight_assignments:
        print(f"   ✅ Flight still has adequate crew coverage")
    else:
        print(f"   ⚠️  Flight may be understaffed")
    
    # Summary
    print(f"\n📋 Summary:")
    print(f"   Targeted approach: {'✅' if other_flights_unchanged else '❌'}")
    print(f"   Crew replacement: {'✅' if unavailable_crew_removed and len(updated_flight_assignments) >= original_flight_assignments else '❌'}")
    print(f"   Recovery score: {recovery_score}/100")
    
    return other_flights_unchanged and unavailable_crew_removed

if __name__ == "__main__":
    success = test_targeted_disruption()
    if success:
        print("\n🎉 Targeted disruption test PASSED!")
    else:
        print("\n💥 Targeted disruption test FAILED!")
        sys.exit(1)
