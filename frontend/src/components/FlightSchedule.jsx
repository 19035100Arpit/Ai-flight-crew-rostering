// // import React, { useState } from 'react';
// // import { 
// //   PaperAirplaneIcon, 
// //   UserIcon, 
// //   ClockIcon,
// //   MagnifyingGlassIcon 
// // } from '@heroicons/react/24/outline';

// // const FlightSchedule = ({ roster }) => {
// //   const [searchTerm, setSearchTerm] = useState('');

// //   const filteredFlights = roster.roster.filter(assignment =>
// //     assignment.flight_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
// //     assignment.crew_id.toLowerCase().includes(searchTerm.toLowerCase())
// //   );

// //   const flightsGrouped = filteredFlights.reduce((acc, assignment) => {
// //     if (!acc[assignment.flight_id]) {
// //       acc[assignment.flight_id] = [];
// //     }
// //     acc[assignment.flight_id].push(assignment);
// //     return acc;
// //   }, {});

// //   const getRoleColor = (role) => {
// //     const colors = {
// //       'Captain': 'bg-red-100 text-red-800 border-red-200',
// //       'First Officer': 'bg-orange-100 text-orange-800 border-orange-200',
// //       'Senior Crew': 'bg-blue-100 text-blue-800 border-blue-200',
// //       'Crew Member': 'bg-green-100 text-green-800 border-green-200',
// //       'Trainee': 'bg-purple-100 text-purple-800 border-purple-200'
// //     };
// //     return colors[role] || 'bg-gray-100 text-gray-800 border-gray-200';
// //   };
// //   console.log("roster----->",roster)
// //   return (
// //     <div className="space-y-6">
// //       {/* Header */}
// //       <div>
// //         <h1 className="text-2xl font-bold text-gray-900">Flight Schedule</h1>
// //         <p className="text-gray-600 mt-1">Crew assignments across all flights</p>
// //       </div>

// //       {/* Search */}
// //       <div className="relative">
// //         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
// //           <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
// //         </div>
// //         <input
// //           type="text"
// //           placeholder="Search flights or crew members..."
// //           value={searchTerm}
// //           onChange={(e) => setSearchTerm(e.target.value)}
// //           className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
// //         />
// //       </div>

// //       {/* Flight Cards */}
// //       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
// //         {Object.entries(flightsGrouped).map(([flightId, assignments]) => (
// //           <div key={flightId} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-indigo-300 transition-all duration-200">
// //             {/* Flight Header */}
// //             <div className="flex items-center justify-between mb-4">
// //               <div className="flex items-center space-x-2">
// //                 <PaperAirplaneIcon className="h-5 w-5 text-indigo-600" />
// //                 <h3 className="text-lg font-semibold text-gray-900">{flightId}</h3>
// //               </div>
// //               <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
// //                 {assignments.length} crew
// //               </span>
// //             </div>

// //             {/* Flight Date and Time */}
// //             <div className="text-sm text-gray-500 mb-4">
// //               <p><strong>Date:</strong> {new Date(assignments[0].departure_time).toLocaleDateString()}</p>
// //               <p><strong>Time:</strong> {new Date(assignments[0].departure_time).toLocaleTimeString()}</p>
// //             </div>

// //             {/* Crew Assignments */}
// //             <div className="space-y-3">
// //               {assignments.map((assignment, index) => (
// //                 <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
// //                   <div className="flex items-center space-x-3">
// //                     <div className="flex-shrink-0">
// //                       <UserIcon className="h-5 w-5 text-gray-400" />
// //                     </div>
// //                     <div>
// //                       <p className="text-sm font-medium text-gray-900">{assignment.crew_id}</p>
// //                       <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getRoleColor(assignment.role)}`}>
// //                         {assignment.role}
// //                       </span>
// //                     </div>
// //                   </div>
// //                   <div className="flex items-center space-x-1 text-sm text-gray-500">
// //                     <ClockIcon className="h-4 w-4" />
// //                     <span>{assignment.duty_hours}h</span>
// //                   </div>
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         ))}
// //       </div>

// //       {/* Empty State */}
// //       {Object.keys(flightsGrouped).length === 0 && (
// //         <div className="text-center py-12">
// //           <PaperAirplaneIcon className="mx-auto h-12 w-12 text-gray-400" />
// //           <h3 className="mt-2 text-sm font-medium text-gray-900">No flights found</h3>
// //           <p className="mt-1 text-sm text-gray-500">
// //             {searchTerm ? 'Try a different search term' : 'No flight assignments available'}
// //           </p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // };

// // export default FlightSchedule;
// import React, { useState } from 'react';
// import { 
//   PaperAirplaneIcon, 
//   UserIcon, 
//   ClockIcon,
//   MagnifyingGlassIcon,
//   ChevronDownIcon,
//   ChevronUpIcon,
//   CalendarIcon,
//   MapPinIcon
// } from '@heroicons/react/24/outline';

// const FlightSchedule = ({ roster }) => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedDate, setSelectedDate] = useState('');
//   const [expandedFlights, setExpandedFlights] = useState({});
//   const [viewMode, setViewMode] = useState('timeline'); // 'timeline' or 'grid'

//   // Extract unique dates from the roster
//   const allDates = [...new Set(roster.roster.map(assignment => 
//     new Date(assignment.departure_time).toLocaleDateString()
//   ))].sort((a, b) => new Date(a) - new Date(b));

//   // Set default selected date to the first date if not set
//   if (!selectedDate && allDates.length > 0) {
//     setSelectedDate(allDates[0]);
//   }

//   const toggleFlightExpansion = (flightId) => {
//     setExpandedFlights(prev => ({
//       ...prev,
//       [flightId]: !prev[flightId]
//     }));
//   };

//   const filteredFlights = roster.roster.filter(assignment => {
//     const matchesSearch = assignment.flight_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       assignment.crew_id.toLowerCase().includes(searchTerm.toLowerCase());
    
//     const matchesDate = selectedDate ? 
//       new Date(assignment.departure_time).toLocaleDateString() === selectedDate : true;
    
//     return matchesSearch && matchesDate;
//   });

//   const flightsGrouped = filteredFlights.reduce((acc, assignment) => {
//     if (!acc[assignment.flight_id]) {
//       acc[assignment.flight_id] = [];
//     }
//     acc[assignment.flight_id].push(assignment);
//     return acc;
//   }, {});

//   // Group by date for timeline view
//   const flightsByDate = filteredFlights.reduce((acc, assignment) => {
//     const date = new Date(assignment.departure_time).toLocaleDateString();
//     if (!acc[date]) {
//       acc[date] = {};
//     }
//     if (!acc[date][assignment.flight_id]) {
//       acc[date][assignment.flight_id] = [];
//     }
//     acc[date][assignment.flight_id].push(assignment);
//     return acc;
//   }, {});

//   const getRoleColor = (role) => {
//     const colors = {
//       'Captain': 'bg-red-100 text-red-800 border-red-200',
//       'First Officer': 'bg-orange-100 text-orange-800 border-orange-200',
//       'Senior Crew': 'bg-blue-100 text-blue-800 border-blue-200',
//       'Crew Member': 'bg-green-100 text-green-800 border-green-200',
//       'Trainee': 'bg-purple-100 text-purple-800 border-purple-200'
//     };
//     return colors[role] || 'bg-gray-100 text-gray-800 border-gray-200';
//   };

//   const getFlightStatus = (departureTime) => {
//     const now = new Date();
//     const departure = new Date(departureTime);
//     const diffHours = (departure - now) / (1000 * 60 * 60);
    
//     if (diffHours < 0) return { status: 'Departed', color: 'bg-gray-100 text-gray-800' };
//     if (diffHours < 2) return { status: 'Boarding', color: 'bg-yellow-100 text-yellow-800' };
//     if (diffHours < 6) return { status: 'Scheduled', color: 'bg-green-100 text-green-800' };
//     return { status: 'Upcoming', color: 'bg-blue-100 text-blue-800' };
//   };

//   const formatFlightDuration = (departure, arrival) => {
//     const dep = new Date(departure);
//     const arr = new Date(arrival);
//     const durationMs = arr - dep;
//     const hours = Math.floor(durationMs / (1000 * 60 * 60));
//     const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
//     return `${hours}h ${minutes}m`;
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-900">Flight Schedule</h1>
//           <p className="text-slate-600 mt-1">Crew assignments and flight timings</p>
//         </div>
        
//         <div className="mt-4 sm:mt-0">
//           <div className="flex space-x-2">
//             <button
//               onClick={() => setViewMode('grid')}
//               className={`px-3 py-2 rounded-lg text-sm font-medium ${
//                 viewMode === 'grid' 
//                   ? 'bg-blue-100 text-blue-700' 
//                   : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
//               }`}
//             >
//               Grid View
//             </button>
//             <button
//               onClick={() => setViewMode('timeline')}
//               className={`px-3 py-2 rounded-lg text-sm font-medium ${
//                 viewMode === 'timeline' 
//                   ? 'bg-blue-100 text-blue-700' 
//                   : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
//               }`}
//             >
//               Timeline
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Filters */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//           {/* Search */}
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//               <MagnifyingGlassIcon className="h-5 w-5 text-slate-400" />
//             </div>
//             <input
//               type="text"
//               placeholder="Search flights or crew..."
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//               className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
//             />
//           </div>

//           {/* Date Filter */}
//           <div className="relative">
//             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//               <CalendarIcon className="h-5 w-5 text-slate-400" />
//             </div>
//             <select
//               value={selectedDate}
//               onChange={(e) => setSelectedDate(e.target.value)}
//               className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
//             >
//               <option value="">All Dates</option>
//               {allDates.map(date => (
//                 <option key={date} value={date}>{date}</option>
//               ))}
//             </select>
//             <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
//               <ChevronDownIcon className="h-4 w-4 text-slate-400" />
//             </div>
//           </div>

//           {/* Status Summary */}
//           <div className="bg-blue-50 rounded-lg p-3 flex items-center justify-center">
//             <div className="text-center">
//               <p className="text-sm text-blue-700 font-medium">{Object.keys(flightsGrouped).length} Flights</p>
//               <p className="text-xs text-blue-600">{filteredFlights.length} Crew Assignments</p>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Timeline View */}
//       {viewMode === 'timeline' ? (
//         <div className="space-y-6">
//           {Object.entries(flightsByDate).map(([date, flights]) => (
//             <div key={date} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
//               {/* Date Header */}
//               <div className="bg-slate-50 px-6 py-3 border-b border-slate-200">
//                 <h3 className="text-lg font-semibold text-slate-800 flex items-center">
//                   <CalendarIcon className="h-5 w-5 mr-2 text-slate-500" />
//                   {date}
//                 </h3>
//               </div>

//               {/* Flights Timeline */}
//               <div className="divide-y divide-slate-200">
//                 {Object.entries(flights).map(([flightId, assignments]) => {
//                   const firstAssignment = assignments[0];
//                   const status = getFlightStatus(firstAssignment.departure_time);
                  
//                   return (
//                     <div key={flightId} className="p-6">
//                       <div className="flex items-center justify-between mb-4">
//                         <div className="flex items-center space-x-3">
//                           <PaperAirplaneIcon className="h-6 w-6 text-blue-600" />
//                           <div>
//                             <h4 className="text-lg font-semibold text-slate-900">{flightId}</h4>
//                             <div className="flex items-center space-x-4 mt-1">
//                               <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
//                                 {status.status}
//                               </span>
//                               <span className="text-sm text-slate-500">
//                                 {assignments.length} crew members
//                               </span>
//                             </div>
//                           </div>
//                         </div>
//                         <button
//                           onClick={() => toggleFlightExpansion(flightId)}
//                           className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
//                         >
//                           {expandedFlights[flightId] ? (
//                             <ChevronUpIcon className="h-5 w-5" />
//                           ) : (
//                             <ChevronDownIcon className="h-5 w-5" />
//                           )}
//                         </button>
//                       </div>

//                       {/* Flight Details */}
//                       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
//                         <div className="flex items-center space-x-2 text-sm text-slate-600">
//                           <ClockIcon className="h-4 w-4" />
//                           <span>
//                             {new Date(firstAssignment.departure_time).toLocaleTimeString()} - {' '}
//                             {new Date(firstAssignment.arrival_time).toLocaleTimeString()}
//                           </span>
//                         </div>
//                         <div className="flex items-center space-x-2 text-sm text-slate-600">
//                           <MapPinIcon className="h-4 w-4" />
//                           <span>{firstAssignment.origin} → {firstAssignment.destination}</span>
//                         </div>
//                         <div className="text-sm text-slate-600">
//                           Duration: {formatFlightDuration(firstAssignment.departure_time, firstAssignment.arrival_time)}
//                         </div>
//                       </div>

//                       {/* Crew Assignments (Collapsible) */}
//                       {expandedFlights[flightId] && (
//                         <div className="bg-slate-50 rounded-lg p-4 mt-4">
//                           <h5 className="text-sm font-medium text-slate-700 mb-3">Crew Assignments</h5>
//                           <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                             {assignments.map((assignment, index) => (
//                               <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200">
//                                 <div className="flex items-center space-x-3">
//                                   <div className="flex-shrink-0">
//                                     <UserIcon className="h-5 w-5 text-slate-400" />
//                                   </div>
//                                   <div>
//                                     <p className="text-sm font-medium text-slate-900">{assignment.crew_id}</p>
//                                     <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getRoleColor(assignment.role)}`}>
//                                       {assignment.role}
//                                     </span>
//                                   </div>
//                                 </div>
//                                 <div className="flex items-center space-x-1 text-sm text-slate-500">
//                                   <ClockIcon className="h-4 w-4" />
//                                   <span>{assignment.duty_hours}h</span>
//                                 </div>
//                               </div>
//                             ))}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </div>
//           ))}
//         </div>
//       ) : (
//         /* Grid View */
//         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//           {Object.entries(flightsGrouped).map(([flightId, assignments]) => {
//             const firstAssignment = assignments[0];
//             const status = getFlightStatus(firstAssignment.departure_time);
            
//             return (
//               <div key={flightId} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md hover:border-blue-300 transition-all duration-200">
//                 {/* Flight Header */}
//                 <div className="flex items-center justify-between mb-4">
//                   <div className="flex items-center space-x-2">
//                     <PaperAirplaneIcon className="h-5 w-5 text-blue-600" />
//                     <h3 className="text-lg font-semibold text-slate-900">{flightId}</h3>
//                   </div>
//                   <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
//                     {status.status}
//                   </span>
//                 </div>

//                 {/* Flight Details */}
//                 <div className="space-y-2 text-sm text-slate-600 mb-4">
//                   <p><strong>Date:</strong> {new Date(firstAssignment.departure_time).toLocaleDateString()}</p>
//                   <p><strong>Time:</strong> {new Date(firstAssignment.departure_time).toLocaleTimeString()} - {new Date(firstAssignment.arrival_time).toLocaleTimeString()}</p>
//                   <p><strong>Route:</strong> {firstAssignment.origin} → {firstAssignment.destination}</p>
//                   <p><strong>Duration:</strong> {formatFlightDuration(firstAssignment.departure_time, firstAssignment.arrival_time)}</p>
//                 </div>

//                 {/* Crew Assignments */}
//                 <div className="space-y-3">
//                   <h4 className="text-sm font-medium text-slate-700">Crew ({assignments.length})</h4>
//                   {assignments.map((assignment, index) => (
//                     <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors">
//                       <div className="flex items-center space-x-3">
//                         <div className="flex-shrink-0">
//                           <UserIcon className="h-5 w-5 text-slate-400" />
//                         </div>
//                         <div>
//                           <p className="text-sm font-medium text-slate-900">{assignment.crew_id}</p>
//                           <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getRoleColor(assignment.role)}`}>
//                             {assignment.role}
//                           </span>
//                         </div>
//                       </div>
//                       <div className="flex items-center space-x-1 text-sm text-slate-500">
//                         <ClockIcon className="h-4 w-4" />
//                         <span>{assignment.duty_hours}h</span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       )}

//       {/* Empty State */}
//       {Object.keys(flightsGrouped).length === 0 && (
//         <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-slate-200">
//           <PaperAirplaneIcon className="mx-auto h-12 w-12 text-slate-400" />
//           <h3 className="mt-2 text-sm font-medium text-slate-900">No flights found</h3>
//           <p className="mt-1 text-sm text-slate-500">
//             {searchTerm || selectedDate ? 'Try adjusting your search filters' : 'No flight assignments available'}
//           </p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default FlightSchedule;

// export default FlightSchedule;
import React, { useState } from 'react';
import { 
  PaperAirplaneIcon, 
  UserIcon, 
  ClockIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CalendarIcon,
  MapPinIcon
} from '@heroicons/react/24/outline';

const FlightSchedule = ({ roster }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFlights, setExpandedFlights] = useState({});
  const [viewMode, setViewMode] = useState('timeline'); // 'timeline' or 'grid'

  const toggleFlightExpansion = (flightId) => {
    setExpandedFlights(prev => ({
      ...prev,
      [flightId]: !prev[flightId]
    }));
  };

  const filteredFlights = roster.roster.filter(assignment => {
    return (
      assignment.flight_id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      assignment.crew_id.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  const flightsGrouped = filteredFlights.reduce((acc, assignment) => {
    if (!acc[assignment.flight_id]) {
      acc[assignment.flight_id] = [];
    }
    acc[assignment.flight_id].push(assignment);
    return acc;
  }, {});

  // Group by date for timeline view
  const flightsByDate = filteredFlights.reduce((acc, assignment) => {
    const date = new Date(assignment.departure_time).toLocaleDateString();
    if (!acc[date]) {
      acc[date] = {};
    }
    if (!acc[date][assignment.flight_id]) {
      acc[date][assignment.flight_id] = [];
    }
    acc[date][assignment.flight_id].push(assignment);
    return acc;
  }, {});

  const getRoleColor = (role) => {
    const colors = {
      'Captain': 'bg-red-100 text-red-800 border-red-200',
      'First Officer': 'bg-orange-100 text-orange-800 border-orange-200',
      'Senior Crew': 'bg-blue-100 text-blue-800 border-blue-200',
      'Crew Member': 'bg-green-100 text-green-800 border-green-200',
      'Trainee': 'bg-purple-100 text-purple-800 border-purple-200'
    };
    return colors[role] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const getFlightStatus = (departureTime) => {
    const now = new Date();
    const departure = new Date(departureTime);
    const diffHours = (departure - now) / (1000 * 60 * 60);
    
    if (diffHours < 0) return { status: 'Departed', color: 'bg-gray-100 text-gray-800' };
    if (diffHours < 2) return { status: 'Boarding', color: 'bg-yellow-100 text-yellow-800' };
    if (diffHours < 6) return { status: 'Scheduled', color: 'bg-green-100 text-green-800' };
    return { status: 'Upcoming', color: 'bg-blue-100 text-blue-800' };
  };

  const formatFlightDuration = (departure, arrival) => {
    const dep = new Date(departure);
    const arr = new Date(arrival);
    const durationMs = arr - dep;
    const hours = Math.floor(durationMs / (1000 * 60 * 60));
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Flight Schedule</h1>
          <p className="text-slate-600 mt-1">Crew assignments and flight timings</p>
        </div>
        
        <div className="mt-4 sm:mt-0">
          <div className="flex space-x-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                viewMode === 'grid' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Grid View
            </button>
            <button
              onClick={() => setViewMode('timeline')}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                viewMode === 'timeline' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Timeline
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search flights or crew..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>

          {/* Status Summary */}
          <div className="bg-blue-50 rounded-lg p-3 flex items-center justify-center">
            <div className="text-center">
              <p className="text-sm text-blue-700 font-medium">{Object.keys(flightsGrouped).length} Flights</p>
              <p className="text-xs text-blue-600">{filteredFlights.length} Crew Assignments</p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline View */}
      {viewMode === 'timeline' ? (
        <div className="space-y-6">
          {Object.entries(flightsByDate).map(([date, flights]) => (
            <div key={date} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              {/* Date Header */}
              <div className="bg-slate-50 px-6 py-3 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-800 flex items-center">
                  <CalendarIcon className="h-5 w-5 mr-2 text-slate-500" />
                  {date}
                </h3>
              </div>

              {/* Flights Timeline */}
              <div className="divide-y divide-slate-200">
                {Object.entries(flights).map(([flightId, assignments]) => {
                  const firstAssignment = assignments[0];
                  const status = getFlightStatus(firstAssignment.departure_time);
                  
                  return (
                    <div key={flightId} className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <PaperAirplaneIcon className="h-6 w-6 text-blue-600" />
                          <div>
                            <h4 className="text-lg font-semibold text-slate-900">{flightId}</h4>
                            <div className="flex items-center space-x-4 mt-1">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                                {status.status}
                              </span>
                              <span className="text-sm text-slate-500">
                                {assignments.length} crew members
                              </span>
                            </div>
                          </div>
                        </div>
                        <button
                          onClick={() => toggleFlightExpansion(flightId)}
                          className="p-2 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                        >
                          {expandedFlights[flightId] ? (
                            <ChevronUpIcon className="h-5 w-5" />
                          ) : (
                            <ChevronDownIcon className="h-5 w-5" />
                          )}
                        </button>
                      </div>

                      {/* Flight Details */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center space-x-2 text-sm text-slate-600">
                          <ClockIcon className="h-4 w-4" />
                          <span>
                            {new Date(firstAssignment.departure_time).toLocaleTimeString()} - {' '}
                            {new Date(firstAssignment.arrival_time).toLocaleTimeString()}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-slate-600">
                          <MapPinIcon className="h-4 w-4" />
                          <span>{firstAssignment.origin} → {firstAssignment.destination}</span>
                        </div>
                        <div className="text-sm text-slate-600">
                          Duration: {formatFlightDuration(firstAssignment.departure_time, firstAssignment.arrival_time)}
                        </div>
                      </div>

                      {/* Crew Assignments (Collapsible) */}
                      {expandedFlights[flightId] && (
                        <div className="bg-slate-50 rounded-lg p-4 mt-4">
                          <h5 className="text-sm font-medium text-slate-700 mb-3">Crew Assignments</h5>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            {assignments.map((assignment, index) => (
                              <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200">
                                <div className="flex items-center space-x-3">
                                  <div className="flex-shrink-0">
                                    <UserIcon className="h-5 w-5 text-slate-400" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-slate-900">{assignment.crew_id}</p>
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getRoleColor(assignment.role)}`}>
                                      {assignment.role}
                                    </span>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-1 text-sm text-slate-500">
                                  <ClockIcon className="h-4 w-4" />
                                  <span>{assignment.duty_hours}h</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        /* Grid View */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {Object.entries(flightsGrouped).map(([flightId, assignments]) => {
            const firstAssignment = assignments[0];
            const status = getFlightStatus(firstAssignment.departure_time);
            
            return (
              <div key={flightId} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md hover:border-blue-300 transition-all duration-200">
                {/* Flight Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <PaperAirplaneIcon className="h-5 w-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-slate-900">{flightId}</h3>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                    {status.status}
                  </span>
                </div>

                {/* Flight Details */}
                <div className="space-y-2 text-sm text-slate-600 mb-4">
                  <p><strong>Date:</strong> {new Date(firstAssignment.departure_time).toLocaleDateString()}</p>
                  <p><strong>Time:</strong> {new Date(firstAssignment.departure_time).toLocaleTimeString()} - {new Date(firstAssignment.arrival_time).toLocaleTimeString()}</p>
                  <p><strong>Route:</strong> {firstAssignment.origin} → {firstAssignment.destination}</p>
                  <p><strong>Duration:</strong> {formatFlightDuration(firstAssignment.departure_time, firstAssignment.arrival_time)}</p>
                </div>

                {/* Crew Assignments */}
                <div className="space-y-3">
                  <h4 className="text-sm font-medium text-slate-700">Crew ({assignments.length})</h4>
                  {assignments.map((assignment, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors">
                      <div className="flex items-center space-x-3">
                        <div className="flex-shrink-0">
                          <UserIcon className="h-5 w-5 text-slate-400" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">{assignment.crew_id}</p>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getRoleColor(assignment.role)}`}>
                            {assignment.role}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1 text-sm text-slate-500">
                        <ClockIcon className="h-4 w-4" />
                        <span>{assignment.duty_hours}h</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Empty State */}
      {Object.keys(flightsGrouped).length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-slate-200">
          <PaperAirplaneIcon className="mx-auto h-12 w-12 text-slate-400" />
          <h3 className="mt-2 text-sm font-medium text-slate-900">No flights found</h3>
          <p className="mt-1 text-sm text-slate-500">
            {searchTerm ? 'Try adjusting your search filter' : 'No flight assignments available'}
          </p>
        </div>
      )}
    </div>
  );
};

export default FlightSchedule;
