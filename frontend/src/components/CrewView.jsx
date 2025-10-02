// import React, { useState } from 'react';
// import { 
//   UserIcon, 
//   ClockIcon, 
//   PaperAirplaneIcon,
//   MagnifyingGlassIcon,
//   ExclamationTriangleIcon
// } from '@heroicons/react/24/outline';

// const CrewView = ({ roster }) => {
//   const [searchTerm, setSearchTerm] = useState('');

//   const crewAssignments = roster.roster.reduce((acc, assignment) => {
//     if (!acc[assignment.crew_id]) {
//       acc[assignment.crew_id] = [];
//     }
//     acc[assignment.crew_id].push(assignment);
//     return acc;
//   }, {});

//   const crewHours = {};
//   Object.entries(crewAssignments).forEach(([crewId, assignments]) => {
//     crewHours[crewId] = assignments.reduce((total, assignment) => total + assignment.duty_hours, 0);
//   });

//   const filteredCrew = Object.entries(crewAssignments)
//     .filter(([crewId]) => crewId.toLowerCase().includes(searchTerm.toLowerCase()))
//     .sort(([crewA], [crewB]) => crewA.localeCompare(crewB));

//   const getRoleColor = (role) => {
//     const colors = {
//       'Captain': 'bg-red-500',
//       'First Officer': 'bg-orange-500',
//       'Senior Crew': 'bg-blue-500',
//       'Crew Member': 'bg-green-500',
//       'Trainee': 'bg-purple-500'
//     };
//     return colors[role] || 'bg-gray-500';
//   };

//   const getDutyLevelColor = (hours) => {
//     if (hours > 14) return 'bg-red-500';
//     if (hours > 12) return 'bg-orange-500';
//     if (hours > 10) return 'bg-yellow-500';
//     return 'bg-green-500';
//   };

//   return (
//     <div className="space-y-6">
//       {/* Header */}
//       <div>
//         <h1 className="text-2xl font-bold text-gray-900">Crew Assignments</h1>
//         <p className="text-gray-600 mt-1">Individual crew member schedules and duty hours</p>
//       </div>

//       {/* Search */}
//       <div className="relative">
//         <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
//           <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
//         </div>
//         <input
//           type="text"
//           placeholder="Search crew members..."
//           value={searchTerm}
//           onChange={(e) => setSearchTerm(e.target.value)}
//           className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200"
//         />
//       </div>

//       {/* Crew Cards Grid */}
//       <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
//         {filteredCrew.map(([crewId, assignments]) => {
//           const totalHours = crewHours[crewId];
//           const role = assignments[0]?.role || 'Unknown';
          
//           return (
//             <div key={crewId} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md hover:border-indigo-300 transition-all duration-200">
//               {/* Crew Header */}
//               <div className="flex items-center justify-between mb-4">
//                 <div className="flex items-center space-x-3">
//                   <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white ${getRoleColor(role)}`}>
//                     <UserIcon className="h-5 w-5" />
//                   </div>
//                   <div>
//                     <h3 className="text-lg font-semibold text-gray-900">{crewId}</h3>
//                     <p className="text-sm text-gray-500">{role}</p>
//                   </div>
//                 </div>
//                 <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
//                   totalHours > 14 ? 'bg-red-100 text-red-800' :
//                   totalHours > 12 ? 'bg-orange-100 text-orange-800' :
//                   'bg-green-100 text-green-800'
//                 }`}>
//                   <ClockIcon className="h-4 w-4 mr-1" />
//                   {totalHours.toFixed(1)}h
//                 </div>
//               </div>

//               {/* Duty Hours Progress */}
//               <div className="mb-4">
//                 <div className="flex justify-between text-sm text-gray-600 mb-1">
//                   <span>Duty Hours</span>
//                   <span>{totalHours.toFixed(1)} / 14h</span>
//                 </div>
//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div
//                     className={`h-2 rounded-full transition-all duration-500 ${getDutyLevelColor(totalHours)}`}
//                     style={{ width: `${Math.min((totalHours / 14) * 100, 100)}%` }}
//                   ></div>
//                 </div>
//               </div>

//               {/* Flight Assignments */}
//               <div>
//                 <h4 className="text-sm font-medium text-gray-900 mb-3">Flight Assignments ({assignments.length})</h4>
//                 <div className="space-y-2">
//                   {assignments.map((assignment, index) => (
//                     <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors">
//                       <div className="flex items-center space-x-2">
//                         <PaperAirplaneIcon className="h-4 w-4 text-gray-400" />
//                         <span className="text-sm font-medium text-gray-900">{assignment.flight_id}</span>
//                       </div>
//                       <span className="text-sm text-gray-500">{assignment.duty_hours}h</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           );
//         })}
//       </div>

//       {/* Empty State */}
//       {filteredCrew.length === 0 && (
//         <div className="text-center py-12">
//           <UserIcon className="mx-auto h-12 w-12 text-gray-400" />
//           <h3 className="mt-2 text-sm font-medium text-gray-900">No crew members found</h3>
//           <p className="mt-1 text-sm text-gray-500">
//             {searchTerm ? 'Try a different search term' : 'No crew assignments available'}
//           </p>
//         </div>
//       )}

//       {/* Summary Stats */}
//       <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
//         <h3 className="text-lg font-semibold text-gray-900 mb-4">Crew Summary</h3>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
//             <div className="text-2xl font-bold text-blue-700">{Object.keys(crewAssignments).length}</div>
//             <div className="text-sm text-blue-600">Total Crew</div>
//           </div>
//           <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
//             <div className="text-2xl font-bold text-green-700">
//               {Object.values(crewHours).filter(h => h <= 10).length}
//             </div>
//             <div className="text-sm text-green-600">Under 10h</div>
//           </div>
//           <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200">
//             <div className="text-2xl font-bold text-orange-700">
//               {Object.values(crewHours).filter(h => h > 10 && h <= 14).length}
//             </div>
//             <div className="text-sm text-orange-600">10-14h</div>
//           </div>
//           <div className="text-center p-4 bg-red-50 rounded-lg border border-red-200">
//             <div className="text-2xl font-bold text-red-700">
//               {Object.values(crewHours).filter(h => h > 14).length}
//             </div>
//             <div className="text-sm text-red-600">Over 14h</div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default CrewView;
import React, { useState } from 'react';
import { 
  UserIcon, 
  ClockIcon, 
  PaperAirplaneIcon,
  MagnifyingGlassIcon,
  ExclamationTriangleIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  CalendarIcon,
  MapPinIcon,
  FunnelIcon,
  ArrowsRightLeftIcon
} from '@heroicons/react/24/outline';

const CrewView = ({ roster }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');
  const [sortBy, setSortBy] = useState('name');
  const [expandedCrew, setExpandedCrew] = useState({});
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

  // Process crew data
  const crewAssignments = roster.roster.reduce((acc, assignment) => {
    if (!acc[assignment.crew_id]) {
      acc[assignment.crew_id] = [];
    }
    acc[assignment.crew_id].push(assignment);
    return acc;
  }, {});

  // Calculate crew hours and other stats
  const crewHours = {};
  const crewStats = {};
  
  Object.entries(crewAssignments).forEach(([crewId, assignments]) => {
    crewHours[crewId] = assignments.reduce((total, assignment) => total + assignment.duty_hours, 0);
    crewStats[crewId] = {
      role: assignments[0]?.role || 'Unknown',
      totalFlights: assignments.length,
      totalHours: crewHours[crewId],
      firstAssignment: assignments[0],
      lastAssignment: assignments[assignments.length - 1]
    };
  });

  // Get unique roles for filter
  const uniqueRoles = ['All', ...new Set(Object.values(crewStats).map(stat => stat.role))];

  // Filter and sort crew
  const filteredCrew = Object.entries(crewStats)
    .filter(([crewId, stats]) => {
      const matchesSearch = crewId.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesRole = selectedRole === 'All' || stats.role === selectedRole;
      return matchesSearch && matchesRole;
    })
    .sort(([crewA, statsA], [crewB, statsB]) => {
      switch (sortBy) {
        case 'hours':
          return statsB.totalHours - statsA.totalHours;
        case 'flights':
          return statsB.totalFlights - statsA.totalFlights;
        case 'role':
          return statsA.role.localeCompare(statsB.role);
        default:
          return crewA.localeCompare(crewB);
      }
    });

  const toggleCrewExpansion = (crewId) => {
    setExpandedCrew(prev => ({
      ...prev,
      [crewId]: !prev[crewId]
    }));
  };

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

  const getRoleBadgeColor = (role) => {
    const colors = {
      'Captain': 'bg-red-500',
      'First Officer': 'bg-orange-500',
      'Senior Crew': 'bg-blue-500',
      'Crew Member': 'bg-green-500',
      'Trainee': 'bg-purple-500'
    };
    return colors[role] || 'bg-gray-500';
  };

  const getDutyLevelColor = (hours) => {
    if (hours > 14) return 'bg-red-500';
    if (hours > 12) return 'bg-orange-500';
    if (hours > 10) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getDutyLevelText = (hours) => {
    if (hours > 14) return 'text-red-700 bg-red-100';
    if (hours > 12) return 'text-orange-700 bg-orange-100';
    if (hours > 10) return 'text-yellow-700 bg-yellow-100';
    return 'text-green-700 bg-green-100';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Crew Management</h1>
          <p className="text-slate-600 mt-1">Crew schedules, duty hours, and assignments</p>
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
              onClick={() => setViewMode('list')}
              className={`px-3 py-2 rounded-lg text-sm font-medium ${
                viewMode === 'list' 
                  ? 'bg-blue-100 text-blue-700' 
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              List View
            </button>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search crew members..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
            />
          </div>

          {/* Role Filter */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FunnelIcon className="h-5 w-5 text-slate-400" />
            </div>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
            >
              {uniqueRoles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <ChevronDownIcon className="h-4 w-4 text-slate-400" />
            </div>
          </div>

          {/* Sort By */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <ArrowsRightLeftIcon className="h-5 w-5 text-slate-400" />
            </div>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none"
            >
              <option value="name">Sort by Name</option>
              <option value="role">Sort by Role</option>
              <option value="hours">Sort by Hours</option>
              <option value="flights">Sort by Flights</option>
            </select>
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <ChevronDownIcon className="h-4 w-4 text-slate-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
          <div className="text-2xl font-bold text-blue-600">{Object.keys(crewAssignments).length}</div>
          <div className="text-sm text-slate-600">Total Crew</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
          <div className="text-2xl font-bold text-green-600">
            {Object.values(crewHours).filter(h => h <= 10).length}
          </div>
          <div className="text-sm text-slate-600">Under 10h</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
          <div className="text-2xl font-bold text-orange-600">
            {Object.values(crewHours).filter(h => h > 10 && h <= 14).length}
          </div>
          <div className="text-sm text-slate-600">10-14h</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-center">
          <div className="text-2xl font-bold text-red-600">
            {Object.values(crewHours).filter(h => h > 14).length}
          </div>
          <div className="text-sm text-slate-600">Over 14h</div>
        </div>
      </div>

      {/* Crew Cards Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCrew.map(([crewId, stats]) => (
            <div key={crewId} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md hover:border-blue-300 transition-all duration-200">
              {/* Crew Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-white ${getRoleBadgeColor(stats.role)}`}>
                    <UserIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{crewId}</h3>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(stats.role)}`}>
                      {stats.role}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => toggleCrewExpansion(crewId)}
                  className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100"
                >
                  {expandedCrew[crewId] ? (
                    <ChevronUpIcon className="h-5 w-5" />
                  ) : (
                    <ChevronDownIcon className="h-5 w-5" />
                  )}
                </button>
              </div>

              {/* Duty Hours */}
              <div className="mb-4">
                <div className="flex justify-between text-sm text-slate-600 mb-2">
                  <span>Duty Hours</span>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDutyLevelText(stats.totalHours)}`}>
                    <ClockIcon className="h-3 w-3 mr-1" />
                    {stats.totalHours.toFixed(1)}h
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-500 ${getDutyLevelColor(stats.totalHours)}`}
                    style={{ width: `${Math.min((stats.totalHours / 14) * 100, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>0h</span>
                  <span>14h</span>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-blue-50 rounded-lg p-2 text-center">
                  <div className="text-sm font-semibold text-blue-700">{stats.totalFlights}</div>
                  <div className="text-xs text-blue-600">Flights</div>
                </div>
                <div className="bg-green-50 rounded-lg p-2 text-center">
                  <div className="text-sm font-semibold text-green-700">
                    {stats.firstAssignment ? formatDate(stats.firstAssignment.departure_time) : 'N/A'}
                  </div>
                  <div className="text-xs text-green-600">First Flight</div>
                </div>
              </div>

              {/* Flight Assignments (Collapsible) */}
              {expandedCrew[crewId] && (
                <div className="bg-slate-50 rounded-lg p-4 mt-4">
                  <h4 className="text-sm font-medium text-slate-700 mb-3">Flight Assignments</h4>
                  <div className="space-y-2">
                    {crewAssignments[crewId].map((assignment, index) => (
                      <div key={index} className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200">
                        <div className="flex items-center space-x-2">
                          <PaperAirplaneIcon className="h-4 w-4 text-slate-400" />
                          <div>
                            <p className="text-sm font-medium text-slate-900">{assignment.flight_id}</p>
                            <p className="text-xs text-slate-500">
                              {assignment.origin} → {assignment.destination}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-sm font-medium text-slate-900">{assignment.duty_hours}h</span>
                          <p className="text-xs text-slate-500">
                            {new Date(assignment.departure_time).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Crew List View */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Crew Member
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Role
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Total Hours
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Flights
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {filteredCrew.map(([crewId, stats]) => (
                  <tr key={crewId} className="hover:bg-slate-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center text-white ${getRoleBadgeColor(stats.role)}`}>
                          <UserIcon className="h-5 w-5" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-slate-900">{crewId}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleColor(stats.role)}`}>
                        {stats.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                      {stats.totalHours.toFixed(1)}h
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900">
                      {stats.totalFlights}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getDutyLevelText(stats.totalHours)}`}>
                        {stats.totalHours > 14 ? 'Overtime' : stats.totalHours > 10 ? 'Moderate' : 'Normal'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => toggleCrewExpansion(crewId)}
                        className="text-blue-600 hover:text-blue-900"
                      >
                        {expandedCrew[crewId] ? 'Hide Details' : 'View Details'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Empty State */}
      {filteredCrew.length === 0 && (
        <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-slate-200">
          <UserIcon className="mx-auto h-12 w-12 text-slate-400" />
          <h3 className="mt-2 text-sm font-medium text-slate-900">No crew members found</h3>
          <p className="mt-1 text-sm text-slate-500">
            {searchTerm || selectedRole !== 'All' ? 'Try adjusting your search filters' : 'No crew assignments available'}
          </p>
        </div>
      )}
    </div>
  );
};

export default CrewView;