// // import React, { useState } from 'react';
// // import {
// //   ExclamationTriangleIcon,
// //   UserIcon,
// //   PaperAirplaneIcon,
// //   ArrowPathIcon,
// //   CheckBadgeIcon,
// //   XCircleIcon
// // } from '@heroicons/react/24/outline';

// // const DisruptionSimulator = ({ onDisruption }) => {
// //   const [crewId, setCrewId] = useState('');
// //   const [flightId, setFlightId] = useState('');
// //   const [loading, setLoading] = useState(false);
// //   const [result, setResult] = useState(null);
// //   const [error, setError] = useState('');

// //   const sampleDisruptions = [
// //     { crew: 'PIL0012', flight: '6E1431', description: 'Captain sickness on main flight' },
// //     { crew: 'CAB0076', flight: '6E2280', description: 'Senior crew emergency leave' },
// //     { crew: 'PIL0009', flight: 'I54264', description: 'First Officer family emergency' }
// //   ];

// //   const handleSimulateDisruption = async () => {
// //     if (!crewId || !flightId) {
// //       setError('Please enter both Crew ID and Flight ID');
// //       return;
// //     }

// //     setLoading(true);
// //     setError('');
// //     setResult(null);

// //     try {
// //       const response = await fetch(`http://localhost:8000/api/disrupt/${crewId}/${flightId}`, {
// //         method: 'POST'
// //       });

// //       if (response.ok) {
// //         const data = await response.json();
// //         console.log("the result is ",data)
// //         setResult(data);
// //         onDisruption();
// //       } else {
// //         setError('Failed to simulate disruption');
// //       }
// //     } catch (err) {
// //       setError('Failed to connect to server');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const StatusCard = ({ icon: Icon, title, value, color = 'gray' }) => (
// //     <div className={`bg-${color}-50 border border-${color}-200 rounded-lg p-4`}>
// //       <div className="flex items-center">
// //         <Icon className={`h-5 w-5 text-${color}-600 mr-2`} />
// //         <span className="text-sm font-medium text-gray-700">{title}</span>
// //       </div>
// //       <p className={`text-lg font-bold text-${color}-700 mt-1`}>{value}</p>
// //     </div>
// //   );

// //   return (
// //     <div className="space-y-6">
// //       {/* Header */}
// //       <div>
// //         <h1 className="text-2xl font-bold text-gray-900">Disruption Simulator</h1>
// //         <p className="text-gray-600 mt-1">Test AI recovery from crew unavailability scenarios</p>
// //       </div>

// //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// //         {/* Input Form */}
// //         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
// //           <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
// //             <ExclamationTriangleIcon className="h-5 w-5 text-orange-600 mr-2" />
// //             Simulate Crew Unavailability
// //           </h3>

// //           <div className="space-y-4">
// //             <div>
// //               <label htmlFor="crewId" className="block text-sm font-medium text-gray-700 mb-2">
// //                 Crew ID
// //               </label>
// //               <input
// //                 type="text"
// //                 id="crewId"
// //                 value={crewId}
// //                 onChange={(e) => setCrewId(e.target.value.toUpperCase())}
// //                 placeholder="e.g., PIL0012"
// //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
// //               />
// //             </div>

// //             <div>
// //               <label htmlFor="flightId" className="block text-sm font-medium text-gray-700 mb-2">
// //                 Flight ID
// //               </label>
// //               <input
// //                 type="text"
// //                 id="flightId"
// //                 value={flightId}
// //                 onChange={(e) => setFlightId(e.target.value.toUpperCase())}
// //                 placeholder="e.g., 6E1431"
// //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
// //               />
// //             </div>

// //             <button
// //               onClick={handleSimulateDisruption}
// //               disabled={loading}
// //               className="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
// //             >
// //               {loading ? (
// //                 <>
// //                   <ArrowPathIcon className="h-5 w-5 animate-spin mr-2" />
// //                   Handling Disruption...
// //                 </>
// //               ) : (
// //                 <>
// //                   <ExclamationTriangleIcon className="h-5 w-5 mr-2" />
// //                   Simulate Disruption
// //                 </>
// //               )}
// //             </button>

// //             {error && (
// //               <div className="bg-red-50 border border-red-200 rounded-lg p-4">
// //                 <div className="flex items-center">
// //                   <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
// //                   <span className="text-sm text-red-700">{error}</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>

// //           {/* Quick Examples */}
// //           <div className="mt-6">
// //             <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Examples</h4>
// //             <div className="space-y-2">
// //               {sampleDisruptions.map((disruption, index) => (
// //                 <div
// //                   key={index}
// //                   onClick={() => {
// //                     setCrewId(disruption.crew);
// //                     setFlightId(disruption.flight);
// //                   }}
// //                   className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
// //                 >
// //                   <div>
// //                     <p className="text-sm font-medium text-gray-900">
// //                       {disruption.crew} on {disruption.flight}
// //                     </p>
// //                     <p className="text-xs text-gray-500">{disruption.description}</p>
// //                   </div>
// //                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
// //                     Try
// //                   </span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Results Display */}
// //         <div className="space-y-6">
// //           {result ? (
// //             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
// //               <div className="flex items-center mb-4">
// //                 <CheckBadgeIcon className="h-6 w-6 text-green-600 mr-2" />
// //                 <h3 className="text-lg font-semibold text-gray-900">Disruption Handled Successfully</h3>
// //               </div>

// //               <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
// //                 <div className="flex items-center">
// //                   <CheckBadgeIcon className="h-5 w-5 text-green-600 mr-2" />
// //                   <span className="text-sm text-green-700">
// //                     Successfully removed {result.removed_crew} from flight {result.affected_flight}
// //                   </span>
// //                 </div>
// //               </div>

// //               <div className="grid grid-cols-2 gap-4 mb-4">
// //                 <StatusCard
// //                   icon={ArrowPathIcon}
// //                   title="Recovery Score"
// //                   value={result.recovery_score.toFixed(1)}
// //                   color="blue"
// //                 />
// //                 <StatusCard
// //                   icon={PaperAirplaneIcon}
// //                   title="New Coverage"
// //                   value={`${result.new_metrics.covered_flights}/${result.new_metrics.total_flights}`}
// //                   color="green"
// //                 />
// //               </div>

// //               <div className="bg-gray-50 rounded-lg p-4">
// //                 <h4 className="text-sm font-medium text-gray-700 mb-3">Performance Metrics</h4>
// //                 <div className="grid grid-cols-2 gap-2">
// //                   <span className="text-xs font-medium text-gray-600">Violations:</span>
// //                   <span className={`text-xs font-bold ${result.new_metrics.violations > 0 ? 'text-red-600' : 'text-green-600'}`}>
// //                     {result.new_metrics.violations}
// //                   </span>
                  
// //                   <span className="text-xs font-medium text-gray-600">Crew Utilized:</span>
// //                   <span className="text-xs font-bold text-blue-600">{result.new_metrics.crew_utilized}</span>
                  
// //                   <span className="text-xs font-medium text-gray-600">Max Hours:</span>
// //                   <span className={`text-xs font-bold ${result.new_metrics.max_duty_hours > 14 ? 'text-red-600' : 'text-green-600'}`}>
// //                     {result.new_metrics.max_duty_hours.toFixed(1)}h
// //                   </span>
                  
// //                   <span className="text-xs font-medium text-gray-600">Duplicates:</span>
// //                   <span className="text-xs font-bold text-gray-600">{result.new_metrics.duplicate_assignments}</span>
// //                 </div>
// //               </div>
// //             </div>
// //           ) : (
// //             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
// //               <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
// //                 <InformationCircleIcon className="h-5 w-5 text-blue-600 mr-2" />
// //                 How It Works
// //               </h3>
              
// //               <div className="space-y-3">
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
// //                     <span className="text-xs font-bold text-indigo-600">1</span>
// //                   </div>
// //                   <p className="text-sm text-gray-600">Enter a Crew ID and Flight ID to simulate removal</p>
// //                 </div>
                
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
// //                     <span className="text-xs font-bold text-indigo-600">2</span>
// //                   </div>
// //                   <p className="text-sm text-gray-600">AI system will automatically reassign and optimize</p>
// //                 </div>
                
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
// //                     <span className="text-xs font-bold text-indigo-600">3</span>
// //                   </div>
// //                   <p className="text-sm text-gray-600">New roster maintains compliance and coverage standards</p>
// //                 </div>
                
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
// //                     <span className="text-xs font-bold text-indigo-600">4</span>
// //                   </div>
// //                   <p className="text-sm text-gray-600">View recovery performance metrics and results</p>
// //                 </div>
// //               </div>
              
// //               <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
// //                 <p className="text-xs text-blue-700">
// //                   <strong>Tip:</strong> Use the quick examples to test common disruption scenarios
// //                 </p>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // // Add missing icon component
// // const InformationCircleIcon = ({ className }) => (
// //   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
// //   </svg>
// // );

// // export default DisruptionSimulator;
// // import React, { useState } from 'react';
// // import {
// //   ExclamationTriangleIcon,
// //   UserIcon,
// //   PaperAirplaneIcon,
// //   ArrowPathIcon,
// //   CheckBadgeIcon,
// //   XCircleIcon,
// //   InformationCircleIcon,
// //   ClockIcon,
// //   ChartBarIcon,
// //   UserGroupIcon
// // } from '@heroicons/react/24/outline';

// // const DisruptionSimulator = ({ onDisruption }) => {
// //   const [crewId, setCrewId] = useState('');
// //   const [flightId, setFlightId] = useState('');
// //   const [loading, setLoading] = useState(false);
// //   const [result, setResult] = useState(null);
// //   const [error, setError] = useState('');

// //   const sampleDisruptions = [
// //     { crew: 'PIL0012', flight: '6E1431', description: 'Captain sickness on main flight' },
// //     { crew: 'CAB0076', flight: '6E2280', description: 'Senior crew emergency leave' },
// //     { crew: 'PIL0009', flight: 'I54264', description: 'First Officer family emergency' }
// //   ];

// //   const handleSimulateDisruption = async () => {
// //     if (!crewId || !flightId) {
// //       setError('Please enter both Crew ID and Flight ID');
// //       return;
// //     }

// //     setLoading(true);
// //     setError('');
// //     setResult(null);

// //     try {
// //       const response = await fetch(`http://localhost:8000/api/disrupt/${crewId}/${flightId}`, {
// //         method: 'POST'
// //       });

// //       if (response.ok) {
// //         const data = await response.json();
// //         console.log("the result is ", data);
// //         setResult(data);
// //         onDisruption();
// //       } else {
// //         setError('Failed to simulate disruption');
// //       }
// //     } catch (err) {
// //       setError('Failed to connect to server');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const StatusCard = ({ icon: Icon, title, value, color = 'blue', subtitle }) => (
// //     <div className={`bg-${color}-50 border border-${color}-200 rounded-xl p-4 hover:shadow-sm transition-shadow`}>
// //       <div className="flex items-center mb-2">
// //         <Icon className={`h-5 w-5 text-${color}-600 mr-2`} />
// //         <span className="text-sm font-medium text-slate-700">{title}</span>
// //       </div>
// //       <p className={`text-xl font-bold text-${color}-700`}>{value}</p>
// //       {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
// //     </div>
// //   );

// //   const MetricBadge = ({ label, value, isGood = true }) => (
// //     <div className="flex items-center justify-between py-2">
// //       <span className="text-sm font-medium text-slate-600">{label}</span>
// //       <span className={`text-sm font-bold ${isGood ? 'text-green-600' : 'text-red-600'}`}>
// //         {value}
// //       </span>
// //     </div>
// //   );

// //   return (
// //     <div className="space-y-6">
// //       {/* Header */}
// //       <div className="text-center">
// //         <h1 className="text-2xl font-bold text-slate-900">Disruption Simulator</h1>
// //         <p className="text-slate-600 mt-2">Test AI recovery from crew unavailability scenarios</p>
// //       </div>

// //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// //         {/* Input Form */}
// //         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
// //           <div className="flex items-center mb-6">
// //             <div className="flex items-center justify-center w-10 h-10 bg-orange-100 rounded-lg">
// //               <ExclamationTriangleIcon className="h-6 w-6 text-orange-600" />
// //             </div>
// //             <h3 className="text-lg font-semibold text-slate-900 ml-3">Simulate Crew Unavailability</h3>
// //           </div>

// //           <div className="space-y-4">
// //             <div>
// //               <label htmlFor="crewId" className="block text-sm font-medium text-slate-700 mb-2">
// //                 Crew ID
// //               </label>
// //               <input
// //                 type="text"
// //                 id="crewId"
// //                 value={crewId}
// //                 onChange={(e) => setCrewId(e.target.value.toUpperCase())}
// //                 placeholder="e.g., PIL0012"
// //                 className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
// //               />
// //             </div>

// //             <div>
// //               <label htmlFor="flightId" className="block text-sm font-medium text-slate-700 mb-2">
// //                 Flight ID
// //               </label>
// //               <input
// //                 type="text"
// //                 id="flightId"
// //                 value={flightId}
// //                 onChange={(e) => setFlightId(e.target.value.toUpperCase())}
// //                 placeholder="e.g., 6E1431"
// //                 className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
// //               />
// //             </div>

// //             <button
// //               onClick={handleSimulateDisruption}
// //               disabled={loading}
// //               className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-md hover:shadow-lg"
// //             >
// //               {loading ? (
// //                 <>
// //                   <ArrowPathIcon className="h-5 w-5 animate-spin mr-2" />
// //                   Handling Disruption...
// //                 </>
// //               ) : (
// //                 <>
// //                   <ExclamationTriangleIcon className="h-5 w-5 mr-2" />
// //                   Simulate Disruption
// //                 </>
// //               )}
// //             </button>

// //             {error && (
// //               <div className="bg-red-50 border border-red-200 rounded-lg p-4">
// //                 <div className="flex items-center">
// //                   <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
// //                   <span className="text-sm text-red-700">{error}</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>

// //           {/* Quick Examples */}
// //           <div className="mt-6 pt-6 border-t border-slate-200">
// //             <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center">
// //               <InformationCircleIcon className="h-4 w-4 text-blue-500 mr-2" />
// //               Quick Examples
// //             </h4>
// //             <div className="space-y-2">
// //               {sampleDisruptions.map((disruption, index) => (
// //                 <div
// //                   key={index}
// //                   onClick={() => {
// //                     setCrewId(disruption.crew);
// //                     setFlightId(disruption.flight);
// //                   }}
// //                   className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-200 transition-all duration-200 group"
// //                 >
// //                   <div>
// //                     <p className="text-sm font-medium text-slate-900 group-hover:text-blue-700">
// //                       {disruption.crew} on {disruption.flight}
// //                     </p>
// //                     <p className="text-xs text-slate-500 group-hover:text-blue-600">{disruption.description}</p>
// //                   </div>
// //                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 group-hover:bg-blue-200">
// //                     Try
// //                   </span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Results Display */}
// //         <div className="space-y-6">
// //           {result ? (
// //             <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
// //               <div className="flex items-center mb-6">
// //                 <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-lg">
// //                   <CheckBadgeIcon className="h-6 w-6 text-green-600" />
// //                 </div>
// //                 <h3 className="text-lg font-semibold text-slate-900 ml-3">Disruption Handled Successfully</h3>
// //               </div>

// //               {/* Success Banner */}
// //               <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
// //                 <div className="flex items-center">
// //                   <CheckBadgeIcon className="h-5 w-5 text-green-600 mr-2" />
// //                   <span className="text-sm text-green-700">
// //                     Successfully removed {result.removed_crew} from flight {result.affected_flight}
// //                   </span>
// //                 </div>
// //               </div>

// //               {/* Key Metrics */}
// //               <div className="grid grid-cols-2 gap-4 mb-6">
// //                 <StatusCard
// //                   icon={ChartBarIcon}
// //                   title="Recovery Score"
// //                   value={result.recovery_score.toFixed(1)}
// //                   color="blue"
// //                   subtitle="/100 points"
// //                 />
// //                 <StatusCard
// //                   icon={PaperAirplaneIcon}
// //                   title="Flight Coverage"
// //                   value={`${result.new_metrics.covered_flights}/${result.new_metrics.total_flights}`}
// //                   color="green"
// //                   subtitle="flights covered"
// //                 />
// //                 <StatusCard
// //                   icon={UserGroupIcon}
// //                   title="Crew Utilized"
// //                   value={result.new_metrics.crew_utilized}
// //                   color="purple"
// //                   subtitle="crew members"
// //                 />
// //                 <StatusCard
// //                   icon={ClockIcon}
// //                   title="Max Duty Hours"
// //                   value={result.new_metrics.max_duty_hours.toFixed(1)}
// //                   color="orange"
// //                   subtitle="hours"
// //                 />
// //               </div>

// //               {/* Performance Metrics */}
// //               <div className="bg-slate-50 rounded-xl p-4">
// //                 <h4 className="text-sm font-medium text-slate-700 mb-4 flex items-center">
// //                   <InformationCircleIcon className="h-4 w-4 text-slate-500 mr-2" />
// //                   Performance Metrics
// //                 </h4>
// //                 <div className="space-y-2">
// //                   <MetricBadge 
// //                     label="Regulation Violations" 
// //                     value={result.new_metrics.violations} 
// //                     isGood={result.new_metrics.violations === 0}
// //                   />
// //                   <MetricBadge 
// //                     label="Duplicate Assignments" 
// //                     value={result.new_metrics.duplicate_assignments} 
// //                     isGood={result.new_metrics.duplicate_assignments === 0}
// //                   />
// //                   <MetricBadge 
// //                     label="Uncovered Flights" 
// //                     value={result.new_metrics.total_flights - result.new_metrics.covered_flights} 
// //                     isGood={result.new_metrics.total_flights === result.new_metrics.covered_flights}
// //                   />
// //                   <MetricBadge 
// //                     label="Average Duty Hours" 
// //                     value={`${(result.new_metrics.total_duty_hours / result.new_metrics.crew_utilized).toFixed(1)}h`} 
// //                     isGood={true}
// //                   />
// //                 </div>
// //               </div>

// //               {/* Action Buttons */}
// //               <div className="flex space-x-3 mt-6">
// //                 <button
// //                   onClick={() => {
// //                     setCrewId('');
// //                     setFlightId('');
// //                     setResult(null);
// //                   }}
// //                   className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-4 rounded-lg transition-colors"
// //                 >
// //                   New Simulation
// //                 </button>
// //                 <button
// //                   onClick={onDisruption}
// //                   className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
// //                 >
// //                   View Updated Roster
// //                 </button>
// //               </div>
// //             </div>
// //           ) : (
// //             <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
// //               <div className="flex items-center mb-6">
// //                 <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
// //                   <InformationCircleIcon className="h-6 w-6 text-blue-600" />
// //                 </div>
// //                 <h3 className="text-lg font-semibold text-slate-900 ml-3">How It Works</h3>
// //               </div>
              
// //               <div className="space-y-4">
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
// //                     <span className="text-xs font-bold text-blue-600">1</span>
// //                   </div>
// //                   <p className="text-sm text-slate-600">Enter a Crew ID and Flight ID to simulate removal</p>
// //                 </div>
                
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
// //                     <span className="text-xs font-bold text-blue-600">2</span>
// //                   </div>
// //                   <p className="text-sm text-slate-600">AI system will automatically reassign and optimize</p>
// //                 </div>
                
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
// //                     <span className="text-xs font-bold text-blue-600">3</span>
// //                   </div>
// //                   <p className="text-sm text-slate-600">New roster maintains compliance and coverage standards</p>
// //                 </div>
                
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
// //                     <span className="text-xs font-bold text-blue-600">4</span>
// //                   </div>
// //                   <p className="text-sm text-slate-600">View recovery performance metrics and results</p>
// //                 </div>
// //               </div>
              
// //               <div className="mt-6 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
// //                 <div className="flex items-start">
// //                   <InformationCircleIcon className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
// //                   <p className="text-sm text-blue-700">
// //                     <strong>Pro Tip:</strong> Use the quick examples to test common disruption scenarios and see how the AI system responds to different challenges.
// //                   </p>
// //                 </div>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default DisruptionSimulator;
// // 
// import React, { useState } from 'react';
// import {
//   ExclamationTriangleIcon,
//   UserIcon,
//   PaperAirplaneIcon,
//   ArrowPathIcon,
//   CheckBadgeIcon,
//   XCircleIcon,
//   InformationCircleIcon,
//   ClockIcon,
//   ChartBarIcon,
//   UserGroupIcon,
//   SparklesIcon,
//   ArrowTopRightOnSquareIcon
// } from '@heroicons/react/24/outline';

// const DisruptionSimulator = ({ onDisruption }) => {
//   const [crewId, setCrewId] = useState('');
//   const [flightId, setFlightId] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState('');
//   const [activeTab, setActiveTab] = useState('input'); // 'input' or 'results'

//   const sampleDisruptions = [
//     { crew: 'PIL0012', flight: '6E1431', description: 'Captain sickness on main flight' },
//     { crew: 'CAB0076', flight: '6E2280', description: 'Senior crew emergency leave' },
//     { crew: 'PIL0009', flight: 'I54264', description: 'First Officer family emergency' }
//   ];

//   const handleSimulateDisruption = async () => {
//     if (!crewId || !flightId) {
//       setError('Please enter both Crew ID and Flight ID');
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setResult(null);

//     try {
//       const response = await fetch(`http://localhost:8000/api/disrupt/${crewId}/${flightId}`, {
//         method: 'POST'
//       });

//       if (response.ok) {
//         const data = await response.json();
//         console.log("the result is ", data);
//         setResult(data);
//         setActiveTab('results');
//         onDisruption();
//       } else {
//         setError('Failed to simulate disruption');
//       }
//     } catch (err) {
//       setError('Failed to connect to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const StatusCard = ({ icon: Icon, title, value, color = 'blue', subtitle, trend }) => {
//     const colorConfig = {
//       blue: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: 'text-blue-600' },
//       green: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: 'text-emerald-600' },
//       purple: { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200', icon: 'text-violet-600' },
//       orange: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', icon: 'text-amber-600' },
//       red: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', icon: 'text-red-600' }
//     };

//     const config = colorConfig[color] || colorConfig.blue;

//     return (
//       <div className={`${config.bg} ${config.border} rounded-xl p-4 border hover:shadow-xs transition-shadow`}>
//         <div className="flex items-center mb-2">
//           <Icon className={`h-5 w-5 ${config.icon} mr-2`} />
//           <span className="text-sm font-medium text-slate-700">{title}</span>
//         </div>
//         <p className={`text-xl font-bold ${config.text}`}>{value}</p>
//         {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
//         {trend && (
//           <div className={`flex items-center mt-1 text-xs ${trend > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
//             {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
//           </div>
//         )}
//       </div>
//     );
//   };

//   const MetricBadge = ({ label, value, isGood = true }) => (
//     <div className="flex items-center justify-between py-2">
//       <span className="text-sm font-medium text-slate-600">{label}</span>
//       <span className={`text-sm font-bold ${isGood ? 'text-emerald-600' : 'text-rose-600'}`}>
//         {value}
//       </span>
//     </div>
//   );

//   const resetForm = () => {
//     setCrewId('');
//     setFlightId('');
//     setResult(null);
//     setError('');
//     setActiveTab('input');
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="text-center">
//         <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl mb-3">
//           <ExclamationTriangleIcon className="h-6 w-6 text-white" />
//         </div>
//         <h1 className="text-2xl font-bold text-slate-900">Disruption Simulator</h1>
//         <p className="text-slate-600 mt-2">Test AI recovery from crew unavailability scenarios</p>
//       </div>

//       {/* Tabs */}
//       <div className="flex border-b border-slate-200">
//         <button
//           onClick={() => setActiveTab('input')}
//           className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
//             activeTab === 'input'
//               ? 'border-orange-500 text-orange-700'
//               : 'border-transparent text-slate-500 hover:text-slate-700'
//           }`}
//         >
//           Input Parameters
//         </button>
//         <button
//           onClick={() => result && setActiveTab('results')}
//           className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
//             activeTab === 'results'
//               ? 'border-orange-500 text-orange-700'
//               : 'border-transparent text-slate-500 hover:text-slate-700'
//           } ${!result ? 'opacity-50 cursor-not-allowed' : ''}`}
//         >
//           Simulation Results
//         </button>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Input Form - Always visible but can be smaller when results are shown */}
//         <div className={`bg-white rounded-xl shadow-xs border border-slate-200 p-5 ${activeTab === 'results' ? 'lg:col-span-1' : 'lg:col-span-2'}`}>
//           <div className="flex items-center mb-5">
//             <div className="flex items-center justify-center w-10 h-10 bg-orange-100 rounded-lg">
//               <ExclamationTriangleIcon className="h-6 w-6 text-orange-600" />
//             </div>
//             <h3 className="text-lg font-semibold text-slate-900 ml-3">Simulate Crew Unavailability</h3>
//           </div>

//           <div className="space-y-4">
//             <div>
//               <label htmlFor="crewId" className="block text-sm font-medium text-slate-700 mb-2">
//                 Crew ID
//               </label>
//               <input
//                 type="text"
//                 id="crewId"
//                 value={crewId}
//                 onChange={(e) => setCrewId(e.target.value.toUpperCase())}
//                 placeholder="e.g., PIL0012"
//                 className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
//               />
//             </div>

//             <div>
//               <label htmlFor="flightId" className="block text-sm font-medium text-slate-700 mb-2">
//                 Flight ID
//               </label>
//               <input
//                 type="text"
//                 id="flightId"
//                 value={flightId}
//                 onChange={(e) => setFlightId(e.target.value.toUpperCase())}
//                 placeholder="e.g., 6E1431"
//                 className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
//               />
//             </div>

//             <button
//               onClick={handleSimulateDisruption}
//               disabled={loading}
//               className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-medium py-2.5 px-4 rounded-lg transition-all focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center shadow-xs hover:shadow-sm"
//             >
//               {loading ? (
//                 <>
//                   <ArrowPathIcon className="h-5 w-5 animate-spin mr-2" />
//                   Handling Disruption...
//                 </>
//               ) : (
//                 <>
//                   <SparklesIcon className="h-5 w-5 mr-2" />
//                   Simulate Disruption
//                 </>
//               )}
//             </button>

//             {error && (
//               <div className="bg-red-50 border border-red-200 rounded-lg p-3">
//                 <div className="flex items-center">
//                   <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
//                   <span className="text-sm text-red-700">{error}</span>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Quick Examples */}
//           <div className="mt-6 pt-6 border-t border-slate-200">
//             <h4 className="text-sm font-medium text-slate-700 mb-3 flex items-center">
//               <InformationCircleIcon className="h-4 w-4 text-blue-500 mr-2" />
//               Quick Examples
//             </h4>
//             <div className="space-y-2">
//               {sampleDisruptions.map((disruption, index) => (
//                 <div
//                   key={index}
//                   onClick={() => {
//                     setCrewId(disruption.crew);
//                     setFlightId(disruption.flight);
//                   }}
//                   className="flex items-center justify-between p-3 bg-slate-50 border border-slate-200 rounded-lg cursor-pointer hover:bg-blue-50 hover:border-blue-200 transition-all group"
//                 >
//                   <div>
//                     <p className="text-sm font-medium text-slate-900 group-hover:text-blue-700">
//                       {disruption.crew} on {disruption.flight}
//                     </p>
//                     <p className="text-xs text-slate-500 group-hover:text-blue-600">{disruption.description}</p>
//                   </div>
//                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700 group-hover:bg-blue-200">
//                     Try
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Results Display - Takes 2/3 width when active */}
//         {activeTab === 'results' && result && (
//           <div className="lg:col-span-2 space-y-6">
//             <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5">
//               <div className="flex items-center justify-between mb-5">
//                 <div className="flex items-center">
//                   <div className="flex items-center justify-center w-10 h-10 bg-emerald-100 rounded-lg">
//                     <CheckBadgeIcon className="h-6 w-6 text-emerald-600" />
//                   </div>
//                   <h3 className="text-lg font-semibold text-slate-900 ml-3">Disruption Handled Successfully</h3>
//                 </div>
//                 <button
//                   onClick={resetForm}
//                   className="text-sm text-slate-500 hover:text-slate-700 flex items-center"
//                 >
//                   New Simulation
//                   <ArrowTopRightOnSquareIcon className="h-4 w-4 ml-1" />
//                 </button>
//               </div>

//               {/* Success Banner */}
//               <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-5">
//                 <div className="flex items-center">
//                   <CheckBadgeIcon className="h-5 w-5 text-emerald-600 mr-2" />
//                   <span className="text-sm text-emerald-700">
//                     Successfully removed {result.removed_crew} from flight {result.affected_flight}
//                   </span>
//                 </div>
//               </div>

//               {/* Key Metrics Grid */}
//               <div className="grid grid-cols-2 gap-4 mb-5">
//                 <StatusCard
//                   icon={ChartBarIcon}
//                   title="Recovery Score"
//                   value={result.recovery_score.toFixed(1)}
//                   color="blue"
//                   subtitle="/100 points"
//                   trend={5.2}
//                 />
//                 <StatusCard
//                   icon={PaperAirplaneIcon}
//                   title="Flight Coverage"
//                   value={`${result.new_metrics.covered_flights}/${result.new_metrics.total_flights}`}
//                   color="green"
//                   subtitle="flights covered"
//                   trend={2.1}
//                 />
//                 <StatusCard
//                   icon={UserGroupIcon}
//                   title="Crew Utilized"
//                   value={result.new_metrics.crew_utilized}
//                   color="purple"
//                   subtitle="crew members"
//                   trend={-1.5}
//                 />
//                 <StatusCard
//                   icon={ClockIcon}
//                   title="Max Duty Hours"
//                   value={result.new_metrics.max_duty_hours.toFixed(1)}
//                   color="orange"
//                   subtitle="hours"
//                   trend={-0.8}
//                 />
//               </div>

//               {/* Performance Metrics */}
//               <div className="bg-slate-50 rounded-xl p-4">
//                 <h4 className="text-sm font-medium text-slate-700 mb-4 flex items-center">
//                   <InformationCircleIcon className="h-4 w-4 text-slate-500 mr-2" />
//                   Performance Metrics
//                 </h4>
//                 <div className="grid grid-cols-2 gap-4">
//                   <div className="space-y-2">
//                     <MetricBadge 
//                       label="Regulation Violations" 
//                       value={result.new_metrics.violations} 
//                       isGood={result.new_metrics.violations === 0}
//                     />
//                     <MetricBadge 
//                       label="Duplicate Assignments" 
//                       value={result.new_metrics.duplicate_assignments} 
//                       isGood={result.new_metrics.duplicate_assignments === 0}
//                     />
//                   </div>
//                   <div className="space-y-2">
//                     <MetricBadge 
//                       label="Uncovered Flights" 
//                       value={result.new_metrics.total_flights - result.new_metrics.covered_flights} 
//                       isGood={result.new_metrics.total_flights === result.new_metrics.covered_flights}
//                     />
//                     <MetricBadge 
//                       label="Average Duty Hours" 
//                       value={`${(result.new_metrics.total_duty_hours / result.new_metrics.crew_utilized).toFixed(1)}h`} 
//                       isGood={true}
//                     />
//                   </div>
//                 </div>
//               </div>

//               {/* Action Buttons */}
//               <div className="flex space-x-3 mt-5">
//                 <button
//                   onClick={resetForm}
//                   className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-4 rounded-lg transition-colors"
//                 >
//                   New Simulation
//                 </button>
//                 <button
//                   onClick={onDisruption}
//                   className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-medium py-2 px-4 rounded-lg transition-all"
//                 >
//                   View Updated Roster
//                 </button>
//               </div>
//             </div>

//             {/* How It Works Panel */}
//             <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5">
//               <div className="flex items-center mb-4">
//                 <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
//                   <InformationCircleIcon className="h-6 w-6 text-blue-600" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-slate-900 ml-3">How It Works</h3>
//               </div>
              
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-3">
//                   <div className="flex items-start space-x-3">
//                     <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
//                       <span className="text-xs font-bold text-blue-600">1</span>
//                     </div>
//                     <p className="text-sm text-slate-600">AI identifies optimal replacement crew</p>
//                   </div>
                  
//                   <div className="flex items-start space-x-3">
//                     <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
//                       <span className="text-xs font-bold text-blue-600">2</span>
//                     </div>
//                     <p className="text-sm text-slate-600">Maintains regulatory compliance</p>
//                   </div>
//                 </div>
                
//                 <div className="space-y-3">
//                   <div className="flex items-start space-x-3">
//                     <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
//                       <span className="text-xs font-bold text-blue-600">3</span>
//                     </div>
//                     <p className="text-sm text-slate-600">Minimizes operational impact</p>
//                   </div>
                  
//                   <div className="flex items-start space-x-3">
//                     <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
//                       <span className="text-xs font-bold text-blue-600">4</span>
//                     </div>
//                     <p className="text-sm text-slate-600">Provides recovery analytics</p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* How It Works Panel - Shows when no results yet */}
//         {activeTab === 'input' && (
//           <div className="lg:col-span-1 bg-white rounded-xl shadow-xs border border-slate-200 p-5">
//             <div className="flex items-center mb-4">
//               <div className="flex items-center justify-center w-10 h-10 bg-blue-100 rounded-lg">
//                 <InformationCircleIcon className="h-6 w-6 text-blue-600" />
//               </div>
//               <h3 className="text-lg font-semibold text-slate-900 ml-3">How It Works</h3>
//             </div>
            
//             <div className="space-y-4">
//               <div className="flex items-start space-x-3">
//                 <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
//                   <span className="text-xs font-bold text-blue-600">1</span>
//                 </div>
//                 <p className="text-sm text-slate-600">Enter Crew ID and Flight ID to simulate removal</p>
//               </div>
              
//               <div className="flex items-start space-x-3">
//                 <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
//                   <span className="text-xs font-bold text-blue-600">2</span>
//                 </div>
//                 <p className="text-sm text-slate-600">AI system automatically reassigns and optimizes</p>
//               </div>
              
//               <div className="flex items-start space-x-3">
//                 <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
//                   <span className="text-xs font-bold text-blue-600">3</span>
//                 </div>
//                 <p className="text-sm text-slate-600">New roster maintains compliance standards</p>
//               </div>
              
//               <div className="flex items-start space-x-3">
//                 <div className="flex-shrink-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center mt-0.5">
//                   <span className="text-xs font-bold text-blue-600">4</span>
//                 </div>
//                 <p className="text-sm text-slate-600">View recovery performance metrics</p>
//               </div>
//             </div>
            
//             <div className="mt-5 p-3 bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
//               <div className="flex items-start">
//                 <InformationCircleIcon className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
//                 <p className="text-sm text-blue-700">
//                   <strong>Pro Tip:</strong> Use the quick examples to test common disruption scenarios.
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default DisruptionSimulator;

// // import React, { useState } from 'react';
// // import {
// //   ExclamationTriangleIcon,
// //   UserIcon,
// //   PaperAirplaneIcon,
// //   ArrowPathIcon,
// //   CheckBadgeIcon,
// //   XCircleIcon
// // } from '@heroicons/react/24/outline';

// // const DisruptionSimulator = ({ onDisruption }) => {
// //   const [crewId, setCrewId] = useState('');
// //   const [flightId, setFlightId] = useState('');
// //   const [loading, setLoading] = useState(false);
// //   const [result, setResult] = useState(null);
// //   const [error, setError] = useState('');

// //   const sampleDisruptions = [
// //     { crew: 'PIL0012', flight: '6E1431', description: 'Captain sickness on main flight' },
// //     { crew: 'CAB0076', flight: '6E2280', description: 'Senior crew emergency leave' },
// //     { crew: 'PIL0009', flight: 'I54264', description: 'First Officer family emergency' }
// //   ];

// //   const handleSimulateDisruption = async () => {
// //     if (!crewId || !flightId) {
// //       setError('Please enter both Crew ID and Flight ID');
// //       return;
// //     }

// //     setLoading(true);
// //     setError('');
// //     setResult(null);

// //     try {
// //       const response = await fetch(`http://localhost:8000/api/disrupt/${crewId}/${flightId}`, {
// //         method: 'POST'
// //       });

// //       if (response.ok) {
// //         const data = await response.json();
// //         console.log("the result is ",data)
// //         setResult(data);
// //         onDisruption();
// //       } else {
// //         setError('Failed to simulate disruption');
// //       }
// //     } catch (err) {
// //       setError('Failed to connect to server');
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const StatusCard = ({ icon: Icon, title, value, color = 'gray' }) => (
// //     <div className={`bg-${color}-50 border border-${color}-200 rounded-lg p-4`}>
// //       <div className="flex items-center">
// //         <Icon className={`h-5 w-5 text-${color}-600 mr-2`} />
// //         <span className="text-sm font-medium text-gray-700">{title}</span>
// //       </div>
// //       <p className={`text-lg font-bold text-${color}-700 mt-1`}>{value}</p>
// //     </div>
// //   );

// //   return (
// //     <div className="space-y-6">
// //       {/* Header */}
// //       <div>
// //         <h1 className="text-2xl font-bold text-gray-900">Disruption Simulator</h1>
// //         <p className="text-gray-600 mt-1">Test AI recovery from crew unavailability scenarios</p>
// //       </div>

// //       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
// //         {/* Input Form */}
// //         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
// //           <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
// //             <ExclamationTriangleIcon className="h-5 w-5 text-orange-600 mr-2" />
// //             Simulate Crew Unavailability
// //           </h3>

// //           <div className="space-y-4">
// //             <div>
// //               <label htmlFor="crewId" className="block text-sm font-medium text-gray-700 mb-2">
// //                 Crew ID
// //               </label>
// //               <input
// //                 type="text"
// //                 id="crewId"
// //                 value={crewId}
// //                 onChange={(e) => setCrewId(e.target.value.toUpperCase())}
// //                 placeholder="e.g., PIL0012"
// //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
// //               />
// //             </div>

// //             <div>
// //               <label htmlFor="flightId" className="block text-sm font-medium text-gray-700 mb-2">
// //                 Flight ID
// //               </label>
// //               <input
// //                 type="text"
// //                 id="flightId"
// //                 value={flightId}
// //                 onChange={(e) => setFlightId(e.target.value.toUpperCase())}
// //                 placeholder="e.g., 6E1431"
// //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
// //               />
// //             </div>

// //             <button
// //               onClick={handleSimulateDisruption}
// //               disabled={loading}
// //               className="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
// //             >
// //               {loading ? (
// //                 <>
// //                   <ArrowPathIcon className="h-5 w-5 animate-spin mr-2" />
// //                   Handling Disruption...
// //                 </>
// //               ) : (
// //                 <>
// //                   <ExclamationTriangleIcon className="h-5 w-5 mr-2" />
// //                   Simulate Disruption
// //                 </>
// //               )}
// //             </button>

// //             {error && (
// //               <div className="bg-red-50 border border-red-200 rounded-lg p-4">
// //                 <div className="flex items-center">
// //                   <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
// //                   <span className="text-sm text-red-700">{error}</span>
// //                 </div>
// //               </div>
// //             )}
// //           </div>

// //           {/* Quick Examples */}
// //           <div className="mt-6">
// //             <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Examples</h4>
// //             <div className="space-y-2">
// //               {sampleDisruptions.map((disruption, index) => (
// //                 <div
// //                   key={index}
// //                   onClick={() => {
// //                     setCrewId(disruption.crew);
// //                     setFlightId(disruption.flight);
// //                   }}
// //                   className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
// //                 >
// //                   <div>
// //                     <p className="text-sm font-medium text-gray-900">
// //                       {disruption.crew} on {disruption.flight}
// //                     </p>
// //                     <p className="text-xs text-gray-500">{disruption.description}</p>
// //                   </div>
// //                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
// //                     Try
// //                   </span>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>

// //         {/* Results Display */}
// //         <div className="space-y-6">
// //           {result ? (
// //             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
// //               <div className="flex items-center mb-4">
// //                 <CheckBadgeIcon className="h-6 w-6 text-green-600 mr-2" />
// //                 <h3 className="text-lg font-semibold text-gray-900">Disruption Handled Successfully</h3>
// //               </div>

// //               <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
// //                 <div className="flex items-center">
// //                   <CheckBadgeIcon className="h-5 w-5 text-green-600 mr-2" />
// //                   <span className="text-sm text-green-700">
// //                     Successfully removed {result.removed_crew} from flight {result.affected_flight}
// //                   </span>
// //                 </div>
// //               </div>

// //               <div className="grid grid-cols-2 gap-4 mb-4">
// //                 <StatusCard
// //                   icon={ArrowPathIcon}
// //                   title="Recovery Score"
// //                   value={result.recovery_score.toFixed(1)}
// //                   color="blue"
// //                 />
// //                 <StatusCard
// //                   icon={PaperAirplaneIcon}
// //                   title="New Coverage"
// //                   value={`${result.new_metrics.covered_flights}/${result.new_metrics.total_flights}`}
// //                   color="green"
// //                 />
// //               </div>

// //               <div className="bg-gray-50 rounded-lg p-4">
// //                 <h4 className="text-sm font-medium text-gray-700 mb-3">Performance Metrics</h4>
// //                 <div className="grid grid-cols-2 gap-2">
// //                   <span className="text-xs font-medium text-gray-600">Violations:</span>
// //                   <span className={`text-xs font-bold ${result.new_metrics.violations > 0 ? 'text-red-600' : 'text-green-600'}`}>
// //                     {result.new_metrics.violations}
// //                   </span>
                  
// //                   <span className="text-xs font-medium text-gray-600">Crew Utilized:</span>
// //                   <span className="text-xs font-bold text-blue-600">{result.new_metrics.crew_utilized}</span>
                  
// //                   <span className="text-xs font-medium text-gray-600">Max Hours:</span>
// //                   <span className={`text-xs font-bold ${result.new_metrics.max_duty_hours > 14 ? 'text-red-600' : 'text-green-600'}`}>
// //                     {result.new_metrics.max_duty_hours.toFixed(1)}h
// //                   </span>
                  
// //                   <span className="text-xs font-medium text-gray-600">Duplicates:</span>
// //                   <span className="text-xs font-bold text-gray-600">{result.new_metrics.duplicate_assignments}</span>
// //                 </div>
// //               </div>
// //             </div>
// //           ) : (
// //             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
// //               <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
// //                 <InformationCircleIcon className="h-5 w-5 text-blue-600 mr-2" />
// //                 How It Works
// //               </h3>
              
// //               <div className="space-y-3">
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
// //                     <span className="text-xs font-bold text-indigo-600">1</span>
// //                   </div>
// //                   <p className="text-sm text-gray-600">Enter a Crew ID and Flight ID to simulate removal</p>
// //                 </div>
                
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
// //                     <span className="text-xs font-bold text-indigo-600">2</span>
// //                   </div>
// //                   <p className="text-sm text-gray-600">AI system will automatically reassign and optimize</p>
// //                 </div>
                
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
// //                     <span className="text-xs font-bold text-indigo-600">3</span>
// //                   </div>
// //                   <p className="text-sm text-gray-600">New roster maintains compliance and coverage standards</p>
// //                 </div>
                
// //                 <div className="flex items-start space-x-3">
// //                   <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
// //                     <span className="text-xs font-bold text-indigo-600">4</span>
// //                   </div>
// //                   <p className="text-sm text-gray-600">View recovery performance metrics and results</p>
// //                 </div>
// //               </div>
              
// //               <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
// //                 <p className="text-xs text-blue-700">
// //                   <strong>Tip:</strong> Use the quick examples to test common disruption scenarios
// //                 </p>
// //               </div>
// //             </div>
// //           )}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // // Add missing icon component
// // const InformationCircleIcon = ({ className }) => (
// //   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
// //     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
// //   </svg>
// // );

// // export default DisruptionSimulator;


// import React, { useState } from 'react';
// import {
//   ExclamationTriangleIcon,
//   UserIcon,
//   PaperAirplaneIcon,
//   ArrowPathIcon,
//   CheckBadgeIcon,
//   XCircleIcon
// } from '@heroicons/react/24/outline';

// // Bot avatar component
// const BotAvatar = () => (
//   <div className="flex items-center space-x-2 mb-2">
//     <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-indigo-100">
//       <UserIcon className="h-5 w-5 text-indigo-600" />
//     </span>
//     <span className="font-semibold text-indigo-700">AI Bot</span>
//   </div>
// );

// const DisruptionSimulator = ({ onDisruption }) => {
//   const [crewId, setCrewId] = useState('');
//   const [flightId, setFlightId] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState('');

//   const sampleDisruptions = [
//     { crew: 'PIL0012', flight: '6E1431', description: 'Captain sickness on main flight' },
//     { crew: 'CAB0076', flight: '6E2280', description: 'Senior crew emergency leave' },
//     { crew: 'PIL0009', flight: 'I54264', description: 'First Officer family emergency' }
//   ];

//   const handleSimulateDisruption = async () => {
//     if (!crewId || !flightId) {
//       setError('Please enter both Crew ID and Flight ID');
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setResult(null);

//     try {
//       const response = await fetch(`http://localhost:8000/api/disrupt/${crewId}/${flightId}`, {
//         method: 'POST'
//       });

//       if (response.ok) {
//         const data = await response.json();
//         setResult(data);
//         onDisruption();
//       } else {
//         setError('Failed to simulate disruption');
//       }
//     } catch (err) {
//       setError('Failed to connect to server');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const StatusCard = ({ icon: Icon, title, value, color = 'gray' }) => (
//     <div className={`bg-${color}-50 border border-${color}-200 rounded-lg p-4`}>
//       <div className="flex items-center">
//         <Icon className={`h-5 w-5 text-${color}-600 mr-2`} />
//         <span className="text-sm font-medium text-gray-700">{title}</span>
//       </div>
//       <p className={`text-lg font-bold text-${color}-700 mt-1`}>{value}</p>
//     </div>
//   );

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-gray-900">Disruption Simulator</h1>
//         <p className="text-gray-600 mt-1">Test AI recovery from crew unavailability scenarios</p>
//       </div>

//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Input Form */}
//         <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
//           <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
//             <ExclamationTriangleIcon className="h-5 w-5 text-orange-600 mr-2" />
//             Simulate Crew Unavailability
//           </h3>

//           <div className="space-y-4">
//             <div>
//               <label htmlFor="crewId" className="block text-sm font-medium text-gray-700 mb-2">
//                 Crew ID
//               </label>
//               <input
//                 type="text"
//                 id="crewId"
//                 value={crewId}
//                 onChange={(e) => setCrewId(e.target.value.toUpperCase())}
//                 placeholder="e.g., PIL0012"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
//               />
//             </div>

//             <div>
//               <label htmlFor="flightId" className="block text-sm font-medium text-gray-700 mb-2">
//                 Flight ID
//               </label>
//               <input
//                 type="text"
//                 id="flightId"
//                 value={flightId}
//                 onChange={(e) => setFlightId(e.target.value.toUpperCase())}
//                 placeholder="e.g., 6E1431"
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
//               />
//             </div>

//             <button
//               onClick={handleSimulateDisruption}
//               disabled={loading}
//               className="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
//             >
//               {loading ? (
//                 <>
//                   <ArrowPathIcon className="h-5 w-5 animate-spin mr-2" />
//                   Handling Disruption...
//                 </>
//               ) : (
//                 <>
//                   <ExclamationTriangleIcon className="h-5 w-5 mr-2" />
//                   Simulate Disruption
//                 </>
//               )}
//             </button>

//             {error && (
//               <div className="bg-red-50 border border-red-200 rounded-lg p-4">
//                 <div className="flex items-center">
//                   <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
//                   <span className="text-sm text-red-700">{error}</span>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Quick Examples */}
//           <div className="mt-6">
//             <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Examples</h4>
//             <div className="space-y-2">
//               {sampleDisruptions.map((disruption, index) => (
//                 <div
//                   key={index}
//                   onClick={() => {
//                     setCrewId(disruption.crew);
//                     setFlightId(disruption.flight);
//                   }}
//                   className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
//                 >
//                   <div>
//                     <p className="text-sm font-medium text-gray-900">
//                       {disruption.crew} on {disruption.flight}
//                     </p>
//                     <p className="text-xs text-gray-500">{disruption.description}</p>
//                   </div>
//                   <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
//                     Try
//                   </span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Results Display with Chat Bot */}
//         <div className="space-y-6">
//           {/* Bot "thinking" message while loading */}
//           {loading && (
//             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-start">
//               <BotAvatar />
//               <div className="flex items-center space-x-2 bg-indigo-50 rounded-lg px-4 py-3 mb-2">
//                 <ArrowPathIcon className="h-5 w-5 animate-spin text-indigo-600" />
//                 <span className="text-sm text-gray-700">Analyzing disruption and optimizing roster...</span>
//               </div>
//             </div>
//           )}

//           {/* Bot success message and metrics */}
//           {!loading && result && (
//             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-start">
//               <BotAvatar />
//               <div className="flex items-center mb-4 bg-green-50 rounded-lg px-4 py-3">
//                 <CheckBadgeIcon className="h-6 w-6 text-green-600 mr-2" />
//                 <h3 className="text-lg font-semibold text-gray-900">Disruption Handled Successfully</h3>
//               </div>

//               <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 w-full">
//                 <div className="flex items-center">
//                   <CheckBadgeIcon className="h-5 w-5 text-green-600 mr-2" />
//                   <span className="text-sm text-green-700">
//                     Successfully removed {result.removed_crew} from flight {result.affected_flight}
//                   </span>
//                 </div>
//               </div>

//               <div className="grid grid-cols-2 gap-4 mb-4 w-full">
//                 <StatusCard
//                   icon={ArrowPathIcon}
//                   title="Recovery Score"
//                   value={result.recovery_score.toFixed(1)}
//                   color="blue"
//                 />
//                 <StatusCard
//                   icon={PaperAirplaneIcon}
//                   title="New Coverage"
//                   value={`${result.new_metrics.covered_flights}/${result.new_metrics.total_flights}`}
//                   color="green"
//                 />
//               </div>

//               <div className="bg-gray-50 rounded-lg p-4 w-full">
//                 <h4 className="text-sm font-medium text-gray-700 mb-3">Performance Metrics</h4>
//                 <div className="grid grid-cols-2 gap-2">
//                   <span className="text-xs font-medium text-gray-600">Violations:</span>
//                   <span className={`text-xs font-bold ${result.new_metrics.violations > 0 ? 'text-red-600' : 'text-green-600'}`}>
//                     {result.new_metrics.violations}
//                   </span>
                  
//                   <span className="text-xs font-medium text-gray-600">Crew Utilized:</span>
//                   <span className="text-xs font-bold text-blue-600">{result.new_metrics.crew_utilized}</span>
                  
//                   <span className="text-xs font-medium text-gray-600">Max Hours:</span>
//                   <span className={`text-xs font-bold ${result.new_metrics.max_duty_hours > 14 ? 'text-red-600' : 'text-green-600'}`}>
//                     {result.new_metrics.max_duty_hours.toFixed(1)}h
//                   </span>
                  
//                   <span className="text-xs font-medium text-gray-600">Duplicates:</span>
//                   <span className="text-xs font-bold text-gray-600">{result.new_metrics.duplicate_assignments}</span>
//                 </div>
//               </div>
//             </div>
//           )}

//           {/* Bot "how it works" message */}
//           {!loading && !result && (
//             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-start">
//               <BotAvatar />
//               <div className="bg-blue-50 rounded-lg px-4 py-3 mb-2 w-full">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
//                   <InformationCircleIcon className="h-5 w-5 text-blue-600 mr-2" />
//                   How It Works
//                 </h3>
//                 <div className="space-y-3">
//                   <div className="flex items-start space-x-3">
//                     <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
//                       <span className="text-xs font-bold text-indigo-600">1</span>
//                     </div>
//                     <p className="text-sm text-gray-600">Enter a Crew ID and Flight ID to simulate removal</p>
//                   </div>
//                   <div className="flex items-start space-x-3">
//                     <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
//                       <span className="text-xs font-bold text-indigo-600">2</span>
//                     </div>
//                     <p className="text-sm text-gray-600">AI system will automatically reassign and optimize</p>
//                   </div>
//                   <div className="flex items-start space-x-3">
//                     <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
//                       <span className="text-xs font-bold text-indigo-600">3</span>
//                     </div>
//                     <p className="text-sm text-gray-600">New roster maintains compliance and coverage standards</p>
//                   </div>
//                   <div className="flex items-start space-x-3">
//                     <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
//                       <span className="text-xs font-bold text-indigo-600">4</span>
//                     </div>
//                     <p className="text-sm text-gray-600">View recovery performance metrics and results</p>
//                   </div>
//                 </div>
//               </div>
//               <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg w-full">
//                 <p className="text-xs text-blue-700">
//                   <strong>Tip:</strong> Use the quick examples to test common disruption scenarios
//                 </p>
//               </div>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// // Add missing icon component
// const InformationCircleIcon = ({ className }) => (
//   <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
//     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//   </svg>
// );

// export default DisruptionSimulator;


import React, { useState } from 'react';
import {
  ExclamationTriangleIcon,
  UserIcon,
  PaperAirplaneIcon,
  ArrowPathIcon,
  CheckBadgeIcon,
  XCircleIcon,
  ChatBubbleLeftRightIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';

// Bot avatar component
const BotAvatar = () => (
  <div className="flex items-center space-x-2 mb-2">
    <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-indigo-100">
      <UserIcon className="h-5 w-5 text-indigo-600" />
    </span>
    <span className="font-semibold text-indigo-700">Crew Replacement Bot</span>
  </div>
);

const DisruptionSimulator = ({ onDisruption }) => {
  const [crewId, setCrewId] = useState('');
  const [flightId, setFlightId] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [suggestions, setSuggestions] = useState(null);
  const [showChatbot, setShowChatbot] = useState(false);

  const sampleDisruptions = [
    { crew: 'PIL0012', flight: '6E1431', description: 'Captain sickness on main flight' },
    { crew: 'CAB0076', flight: '6E2280', description: 'Senior crew emergency leave' },
    { crew: 'PIL0009', flight: 'I54264', description: 'First Officer family emergency' }
  ];

  const getReplacementSuggestions = async () => {
    if (!crewId || !flightId) {
      setError('Please enter both Crew ID and Flight ID');
      return;
    }

    setSuggestionsLoading(true);
    setError('');
    setSuggestions(null);
    setShowChatbot(true);

    try {
      const response = await fetch(`http://localhost:8000/api/disruption/suggestions/${crewId}/${flightId}`);
      
      if (response.ok) {
        const data = await response.json();
        setSuggestions(data);
      } else {
        setError('Failed to get replacement suggestions');
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setSuggestionsLoading(false);
    }
  };

  const executeReplacement = async (replacementCrewId) => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(
        `http://localhost:8000/api/disrupt/${crewId}/${flightId}/replace/${replacementCrewId}`,
        { method: 'POST' }
      );

      if (response.ok) {
        const data = await response.json();
        setResult(data);
        setSuggestions(null);
        onDisruption();
      } else {
        setError('Failed to execute replacement');
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleSimulateDisruption = async () => {
    await getReplacementSuggestions();
  };

  const StatusCard = ({ icon: Icon, title, value, color = 'gray' }) => (
    <div className={`bg-${color}-50 border border-${color}-200 rounded-lg p-4`}>
      <div className="flex items-center">
        <Icon className={`h-5 w-5 text-${color}-600 mr-2`} />
        <span className="text-sm font-medium text-gray-700">{title}</span>
      </div>
      <p className={`text-lg font-bold text-${color}-700 mt-1`}>{value}</p>
    </div>
  );

  const CrewSuggestionCard = ({ crew, index }) => (
    <div className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-all duration-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0 w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center">
            <UserIcon className="h-5 w-5 text-indigo-600" />
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{crew.crew_id}</h4>
            <p className="text-sm text-gray-500">{crew.role}</p>
          </div>
        </div>
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
          #{index + 1}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 mb-3">
        <div className="text-sm">
          <span className="text-gray-500">Base:</span>
          <span className="font-medium ml-1">{crew.base}</span>
        </div>
        <div className="text-sm">
          <span className="text-gray-500">Current Duty:</span>
          <span className="font-medium ml-1">{crew.current_duty_hours.toFixed(1)}h</span>
        </div>
        <div className="text-sm">
          <span className="text-gray-500">Rank:</span>
          <span className="font-medium ml-1">{crew.rank}</span>
        </div>
        <div className="text-sm">
          <span className="text-gray-500">Score:</span>
          <span className="font-medium ml-1">{crew.confidence_score}/100</span>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-3 mb-3">
        <p className="text-xs text-gray-600">{crew.reasoning}</p>
      </div>

      <button
        onClick={() => executeReplacement(crew.crew_id)}
        disabled={loading}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Replacing...' : 'Select This Crew Member'}
      </button>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Disruption Simulator</h1>
        <p className="text-gray-600 mt-1">Test AI recovery from crew unavailability scenarios</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <ExclamationTriangleIcon className="h-5 w-5 text-orange-600 mr-2" />
            Simulate Crew Unavailability
          </h3>

          <div className="space-y-4">
            <div>
              <label htmlFor="crewId" className="block text-sm font-medium text-gray-700 mb-2">
                Crew ID
              </label>
              <input
                type="text"
                id="crewId"
                value={crewId}
                onChange={(e) => setCrewId(e.target.value.toUpperCase())}
                placeholder="e.g., PIL0012"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
              />
            </div>

            <div>
              <label htmlFor="flightId" className="block text-sm font-medium text-gray-700 mb-2">
                Flight ID
              </label>
              <input
                type="text"
                id="flightId"
                value={flightId}
                onChange={(e) => setFlightId(e.target.value.toUpperCase())}
                placeholder="e.g., 6E1431"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
              />
            </div>

            <button
              onClick={handleSimulateDisruption}
              disabled={loading || suggestionsLoading}
              className="w-full bg-orange-600 hover:bg-orange-700 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {suggestionsLoading ? (
                <>
                  <ArrowPathIcon className="h-5 w-5 animate-spin mr-2" />
                  Analyzing Disruption...
                </>
              ) : (
                <>
                  <ExclamationTriangleIcon className="h-5 w-5 mr-2" />
                  Get Replacement Suggestions
                </>
              )}
            </button>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center">
                  <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                  <span className="text-sm text-red-700">{error}</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Examples */}
          <div className="mt-6">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Quick Examples</h4>
            <div className="space-y-2">
              {sampleDisruptions.map((disruption, index) => (
                <div
                  key={index}
                  onClick={() => {
                    setCrewId(disruption.crew);
                    setFlightId(disruption.flight);
                  }}
                  className="flex items-center justify-between p-3 bg-gray-50 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {disruption.crew} on {disruption.flight}
                    </p>
                    <p className="text-xs text-gray-500">{disruption.description}</p>
                  </div>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                    Try
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chatbot Interface for Replacement Suggestions */}
        <div className="space-y-6">
          {showChatbot && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-start">
              <BotAvatar />
              
              {suggestionsLoading && (
                <div className="flex items-center space-x-2 bg-indigo-50 rounded-lg px-4 py-3 mb-4 w-full">
                  <ArrowPathIcon className="h-5 w-5 animate-spin text-indigo-600" />
                  <span className="text-sm text-gray-700">Analyzing disruption and finding suitable replacements...</span>
                </div>
              )}

              {suggestions && !suggestionsLoading && (
                <>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4 w-full">
                    <div className="flex items-center">
                      <UserGroupIcon className="h-5 w-5 text-blue-600 mr-2" />
                      <span className="text-sm text-blue-700">
                        Found {suggestions.total_available} available crew members for replacement
                      </span>
                    </div>
                    <p className="text-xs text-blue-600 mt-1">
                      Disrupted: {suggestions.disrupted_crew} on flight {suggestions.affected_flight}
                    </p>
                  </div>

                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Top Replacement Suggestions:</h4>
                  
                  <div className="space-y-4 w-full">
                    {suggestions.suggestions.slice(0, 3).map((crew, index) => (
                      <CrewSuggestionCard key={crew.crew_id} crew={crew} index={index} />
                    ))}
                  </div>

                  <div className="mt-4 p-3 bg-gray-50 rounded-lg w-full">
                    <p className="text-xs text-gray-600">
                      <strong>Note:</strong> Suggestions are ranked based on aircraft qualifications, base compatibility, 
                      current duty hours, role compatibility, and overall experience.
                    </p>
                  </div>
                </>
              )}

              {!suggestions && !suggestionsLoading && (
                <div className="bg-blue-50 rounded-lg px-4 py-3 mb-2 w-full">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                    <InformationCircleIcon className="h-5 w-5 text-blue-600 mr-2" />
                    Crew Replacement Assistant
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">
                    I'll help you find the best replacement crew members when disruptions occur. 
                    Enter a Crew ID and Flight ID to get started.
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-indigo-600">1</span>
                      </div>
                      <p className="text-sm text-gray-600">I analyze crew qualifications and availability</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-indigo-600">2</span>
                      </div>
                      <p className="text-sm text-gray-600">I check DGCA compliance rules</p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0 w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-indigo-600">3</span>
                      </div>
                      <p className="text-sm text-gray-600">I provide ranked suggestions</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Results Display */}
          {result && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-start">
              <BotAvatar />
              <div className="flex items-center mb-4 bg-green-50 rounded-lg px-4 py-3 w-full">
                <CheckBadgeIcon className="h-6 w-6 text-green-600 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900">Replacement Completed Successfully</h3>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4 w-full">
                <div className="flex items-center">
                  <CheckBadgeIcon className="h-5 w-5 text-green-600 mr-2" />
                  <span className="text-sm text-green-700">
                    Successfully replaced {result.removed_crew} with {result.added_crew} on flight {result.affected_flight}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4 w-full">
                <StatusCard
                  icon={PaperAirplaneIcon}
                  title="Flight Coverage"
                  value={`${result.new_metrics.covered_flights}/${result.new_metrics.total_flights}`}
                  color="green"
                />
                <StatusCard
                  icon={UserGroupIcon}
                  title="Crew Utilized"
                  value={result.new_metrics.crew_utilized}
                  color="blue"
                />
              </div>

              <div className="bg-gray-50 rounded-lg p-4 w-full">
                <h4 className="text-sm font-medium text-gray-700 mb-3">Updated Metrics</h4>
                <div className="grid grid-cols-2 gap-2">
                  <span className="text-xs font-medium text-gray-600">Violations:</span>
                  <span className={`text-xs font-bold ${result.new_metrics.violations > 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {result.new_metrics.violations}
                  </span>
                  
                  <span className="text-xs font-medium text-gray-600">Max Hours:</span>
                  <span className={`text-xs font-bold ${result.new_metrics.max_duty_hours > 14 ? 'text-red-600' : 'text-green-600'}`}>
                    {result.new_metrics.max_duty_hours.toFixed(1)}h
                  </span>
                  
                  <span className="text-xs font-medium text-gray-600">Duplicates:</span>
                  <span className="text-xs font-bold text-gray-600">{result.new_metrics.duplicate_assignments}</span>
                </div>
              </div>
            </div>
          )}

          {/* Default state when no chatbot is active */}
          {!showChatbot && !result && (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 flex flex-col items-start">
              <BotAvatar />
              <div className="bg-blue-50 rounded-lg px-4 py-3 mb-2 w-full">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <InformationCircleIcon className="h-5 w-5 text-blue-600 mr-2" />
                  Crew Replacement Assistant
                </h3>
                <p className="text-sm text-gray-600">
                  I'm here to help you manage crew disruptions. Enter a Crew ID and Flight ID above to get 
                  AI-powered replacement suggestions that comply with DGCA regulations.
                </p>
              </div>
              <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg w-full">
                <p className="text-xs text-blue-700">
                  <strong>Tip:</strong> Use the quick examples to test common disruption scenarios
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Add missing icon component
const InformationCircleIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

export default DisruptionSimulator;