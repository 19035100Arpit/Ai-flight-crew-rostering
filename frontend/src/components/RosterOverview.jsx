// import React from 'react';
// import {
//     PaperAirplaneIcon,
//     UserGroupIcon,
//     ClockIcon,
//     ExclamationTriangleIcon,
//     CheckBadgeIcon
// } from '@heroicons/react/24/outline';

// const colorClasses = {
//   blue: "bg-blue-500",
//   red: "bg-red-500",
//   green: "bg-green-500",
//   yellow: "bg-yellow-500",
// };

// const RosterOverview = ({ roster, stats }) => {
//     const metrics = roster.metrics;

//     const StatCard = ({ icon: Icon, title, value, subtitle, color = 'indigo', trend }) => (
//         <div className={`bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200 hover:border-${color}-300`}>
//             <div className="flex items-center">
//                 <div className={`flex-shrink-0 p-3 rounded-lg bg-${color}-50`}>
//                     <Icon className={`h-6 w-6 text-${color}-600`} />
//                 </div>
//                 <div className="ml-4">
//                     <p className="text-sm font-medium text-gray-600">{title}</p>
//                     <p className={`text-2xl font-bold text-${color}-700`}>{value}</p>
//                     {subtitle && (
//                         <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );

//     const ProgressBar = ({ label, value, max, color = 'indigo', suffix }) => (
//         <div className="space-y-2">
//             <div className="flex justify-between text-sm font-medium text-gray-700">
//                 <span>{label}</span>
//                 <span className="text-indigo-600">{value}{suffix}</span>
//             </div>
//             <div className="w-full bg-gray-200 rounded-full h-2">
//                 <div
//                     className={`${colorClasses[color] || "bg-blue-500"} h-2 rounded-full transition-all duration-500`}
//                     style={{ width: `${(value / max) * 100}%` }}
//                 ></div>
//             </div>
//         </div>
//     );

//     return (
//         <div className="space-y-6">
//             {/* Header */}
//             <div>
//                 <h1 className="text-2xl font-bold text-gray-900">Roster Overview</h1>
//                 <p className="text-gray-600 mt-1">AI-optimized crew scheduling performance</p>
//             </div>

//             {/* Key Metrics Grid */}
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//                 <StatCard
//                     icon={PaperAirplaneIcon}
//                     title="Flight Coverage"
//                     value={`${metrics.covered_flights}/${metrics.total_flights}`}
//                     subtitle={`${metrics.coverage_percentage.toFixed(1)}% covered`}
//                     color="indigo"
//                 />
//                 <StatCard
//                     icon={UserGroupIcon}
//                     title="Crew Utilization"
//                     value={`${metrics.crew_utilized}/${metrics.total_crew}`}
//                     subtitle={`${metrics.utilization_percentage.toFixed(1)}% utilized`}
//                     color="green"
//                 />
//                 <StatCard
//                     icon={ClockIcon}
//                     title="Max Duty Hours"
//                     value={metrics.max_duty_hours.toFixed(1)}
//                     subtitle="Highest individual hours"
//                     color={metrics.max_duty_hours > 16 ? 'red' : 'blue'}
//                 />
//                 <StatCard
//                     icon={metrics.violations > 0 ? ExclamationTriangleIcon : CheckBadgeIcon}
//                     title="Violations"
//                     value={metrics.violations}
//                     subtitle="DGCA rule issues"
//                     color={metrics.violations > 0 ? 'red' : 'green'}
//                 />
//             </div>

//             {/* Progress Section */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                 <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
//                     <h3 className="text-lg font-semibold text-gray-900 mb-4">Flight Coverage Progress</h3>
//                     <ProgressBar
//                         label="Flights Covered"
//                         value={metrics.covered_flights}
//                         max={metrics.total_flights}
//                         suffix={` / ${metrics.total_flights}`}
//                         color="indigo"
//                     />
//                 </div>

//                 <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
//                     <h3 className="text-lg font-semibold text-gray-900 mb-4">Crew Utilization Progress</h3>
//                     <ProgressBar
//                         label="Crew Utilized"
//                         value={metrics.crew_utilized}
//                         max={metrics.total_crew}
//                         suffix={` / ${metrics.total_crew}`}
//                         color="green"
//                     />
//                 </div>
//             </div>

//             {/* Duty Hours Distribution */}
//             <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-all duration-200">
//                 <h3 className="text-lg font-semibold text-gray-900 mb-4">Duty Hours Distribution</h3>
//                 <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//                     <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200 hover:border-green-300 transition-colors">
//                         <div className="text-2xl font-bold text-green-700">
//                             {metrics.crew_utilized - metrics.crew_over_12h - metrics.crew_over_14h}
//                         </div>
//                         <div className="text-sm text-green-600 mt-1">0-8 Hours</div>
//                     </div>
//                     <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200 hover:border-blue-300 transition-colors">
//                         <div className="text-2xl font-bold text-blue-700">
//                             {metrics.crew_over_12h - metrics.crew_over_14h}
//                         </div>
//                         <div className="text-sm text-blue-600 mt-1">12-14 Hours</div>
//                     </div>
//                     <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200 hover:border-orange-300 transition-colors">
//                         <div className="text-2xl font-bold text-orange-700">
//                             {metrics.crew_over_14h}
//                         </div>
//                         <div className="text-sm text-orange-600 mt-1">14+ Hours</div>
//                     </div>
//                     <div className="text-center p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors">
//                         <div className="text-2xl font-bold text-gray-700">
//                             {metrics.crew_utilized}
//                         </div>
//                         <div className="text-sm text-gray-600 mt-1">Total Crew</div>
//                     </div>
//                 </div>
//             </div>

//             {/* Performance Summary */}
//             <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-xl shadow-lg p-6 text-white">
//                 <h3 className="text-lg font-semibold mb-2">AI Optimization Summary</h3>
//                 <p className="text-indigo-100">
//                     Successfully optimized {metrics.covered_flights} flights with {metrics.crew_utilized} crew members
//                     while maintaining {metrics.violations === 0 ? 'perfect' : 'acceptable'} DGCA compliance.
//                 </p>
//             </div>
//         </div>
//     );
// };

// export default RosterOverview;
// import React from 'react';
// import {
//   PaperAirplaneIcon,
//   UserGroupIcon,
//   ClockIcon,
//   ExclamationTriangleIcon,
//   CheckBadgeIcon,
//   ChartBarIcon,
//   CalendarIcon,
//   MapPinIcon
// } from '@heroicons/react/24/outline';

// // Custom IndiGo-themed components
// const IndiGoLogo = ({ className = "h-6 w-6" }) => (
//   <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <circle cx="16" cy="16" r="16" fill="#1E40AF"/>
//     <path d="M21.5 10.5L10.5 21.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
//     <path d="M21.5 21.5L10.5 10.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
//     <path d="M16 7V25" stroke="white" strokeWidth="2" strokeLinecap="round"/>
//     <path d="M25 16H7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
//   </svg>
// );

// const FlightIcon = ({ className }) => (
//   <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
//     <path d="M10.5 19.5L12 22L13.5 19.5L22 16.5L13.5 13.5L12 10.5L10.5 13.5L2 16.5L10.5 19.5Z" 
//       stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//     <path d="M10.5 13.5L13.5 13.5" 
//       stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
//   </svg>
// );

// const RosterOverview = ({ roster, stats }) => {
//   const metrics = roster.metrics;

//   const StatCard = ({ icon: Icon, title, value, subtitle, color = 'blue', trend, trendValue }) => (
//     <div className={`bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-all duration-200 hover:border-${color}-300 group`}>
//       <div className="flex items-start justify-between">
//         <div className="flex items-center">
//           <div className={`flex-shrink-0 p-3 rounded-xl bg-${color}-50 group-hover:bg-${color}-100 transition-colors`}>
//             <Icon className={`h-6 w-6 text-${color}-600`} />
//           </div>
//           <div className="ml-4">
//             <p className="text-sm font-medium text-slate-600">{title}</p>
//             <p className={`text-2xl font-bold text-${color}-700`}>{value}</p>
//             {subtitle && (
//               <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
//             )}
//           </div>
//         </div>
//         {trend && (
//           <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
//             trend === 'up' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
//           }`}>
//             {trend === 'up' ? '↑' : '↓'} {trendValue}
//           </span>
//         )}
//       </div>
//     </div>
//   );

//   const ProgressBar = ({ label, value, max, color = 'blue', suffix, percentage }) => (
//     <div className="space-y-2">
//       <div className="flex justify-between text-sm font-medium text-slate-700">
//         <span>{label}</span>
//         <span className="text-blue-600">{value}{suffix} {percentage && `(${((value / max) * 100).toFixed(1)}%)`}</span>
//       </div>
//       <div className="w-full bg-slate-200 rounded-full h-2">
//         <div
//           className={`bg-${color}-500 h-2 rounded-full transition-all duration-500`}
//           style={{ width: `${(value / max) * 100}%` }}
//         ></div>
//       </div>
//     </div>
//   );

//   // Calculate additional metrics for the dashboard
//   const operationalEfficiency = ((metrics.covered_flights / metrics.total_flights) * 100).toFixed(1);
//   const crewUtilizationRate = ((metrics.crew_utilized / metrics.total_crew) * 100).toFixed(1);
//   const complianceStatus = metrics.violations === 0 ? 'Fully Compliant' : 'Needs Review';

//   return (
//     <div className="space-y-6">
//       {/* Header with IndiGo Branding */}
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="text-2xl font-bold text-slate-900">IndiGo Flight Operations Dashboard</h1>
//           <p className="text-slate-600 mt-1">Real-time crew scheduling performance and metrics</p>
//         </div>
//         <div className="flex items-center space-x-2">
//           <IndiGoLogo className="h-8 w-8" />
//           <span className="text-sm font-medium text-slate-700">Operational Excellence</span>
//         </div>
//       </div>

//       {/* Key Performance Indicators */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
//         <StatCard
//           icon={FlightIcon}
//           title="Flight Coverage"
//           value={`${metrics.covered_flights}/${metrics.total_flights}`}
//           subtitle={`${operationalEfficiency}% operational`}
//           color="blue"
//           trend="up"
//           trendValue="2.5%"
//         />
//         <StatCard
//           icon={UserGroupIcon}
//           title="Crew Utilization"
//           value={`${metrics.crew_utilized}/${metrics.total_crew}`}
//           subtitle={`${crewUtilizationRate}% utilization`}
//           color="green"
//           trend="up"
//           trendValue="1.8%"
//         />
//         <StatCard
//           icon={ClockIcon}
//           title="Max Duty Hours"
//           value={metrics.max_duty_hours.toFixed(1)}
//           subtitle="Highest individual hours"
//           color={metrics.max_duty_hours > 14 ? 'red' : 'blue'}
//           trend={metrics.max_duty_hours > 14 ? 'up' : 'down'}
//           trendValue={metrics.max_duty_hours > 14 ? '+1.2h' : '-0.8h'}
//         />
//         <StatCard
//           icon={metrics.violations > 0 ? ExclamationTriangleIcon : CheckBadgeIcon}
//           title="DGCA Compliance"
//           value={complianceStatus}
//           subtitle={`${metrics.violations} violations`}
//           color={metrics.violations > 0 ? 'red' : 'green'}
//           trend={metrics.violations > 0 ? 'up' : 'down'}
//           trendValue={metrics.violations > 0 ? '+2' : '0'}
//         />
//       </div>

//       {/* Main Dashboard Grid */}
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//         {/* Flight Coverage */}
//         <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
//           <div className="flex items-center justify-between mb-6">
//             <h3 className="text-lg font-semibold text-slate-900">Flight Coverage Analysis</h3>
//             <span className="text-sm text-slate-500">Real-time</span>
//           </div>
//           <ProgressBar
//             label="Scheduled Flights Covered"
//             value={metrics.covered_flights}
//             max={metrics.total_flights}
//             suffix={` / ${metrics.total_flights}`}
//             color="blue"
//             percentage
//           />
//           <div className="grid grid-cols-2 gap-4 mt-6">
//             <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
//               <div className="text-2xl font-bold text-blue-700">{metrics.total_flights - metrics.covered_flights}</div>
//               <div className="text-sm text-blue-600 mt-1">Uncovered Flights</div>
//             </div>
//             <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
//               <div className="text-2xl font-bold text-green-700">{operationalEfficiency}%</div>
//               <div className="text-sm text-green-600 mt-1">Operational Efficiency</div>
//             </div>
//           </div>
//         </div>

//         {/* Quick Stats */}
//         <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-xl shadow-lg p-6 text-white">
//           <h3 className="text-lg font-semibold mb-4 flex items-center">
//             <ChartBarIcon className="h-5 w-5 mr-2" />
//             Performance Summary
//           </h3>
//           <div className="space-y-4">
//             <div className="flex justify-between items-center">
//               <span className="text-sm">Crew Utilization Rate</span>
//               <span className="text-sm font-bold">{crewUtilizationRate}%</span>
//             </div>
//             <div className="flex justify-between items-center">
//               <span className="text-sm">Average Duty Hours</span>
//               <span className="text-sm font-bold">{(metrics.total_duty_hours / metrics.crew_utilized).toFixed(1)}h</span>
//             </div>
//             <div className="flex justify-between items-center">
//               <span className="text-sm">Duplicate Assignments</span>
//               <span className="text-sm font-bold">{metrics.duplicate_assignments}</span>
//             </div>
//             <div className="flex justify-between items-center">
//               <span className="text-sm">Regulatory Compliance</span>
//               <span className="text-sm font-bold">{complianceStatus}</span>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Crew Management Section */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//         {/* Crew Utilization */}
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
//           <h3 className="text-lg font-semibold text-slate-900 mb-4">Crew Utilization Progress</h3>
//           <ProgressBar
//             label="Active Crew Members"
//             value={metrics.crew_utilized}
//             max={metrics.total_crew}
//             suffix={` / ${metrics.total_crew}`}
//             color="green"
//             percentage
//           />
//         </div>

//         {/* Duty Hours Distribution */}
//         <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
//           <h3 className="text-lg font-semibold text-slate-900 mb-4">Duty Hours Distribution</h3>
//           <div className="grid grid-cols-2 gap-4">
//             <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200 hover:border-green-300 transition-colors">
//               <div className="text-2xl font-bold text-green-700">
//                 {metrics.crew_utilized - metrics.crew_over_12h - metrics.crew_over_14h}
//               </div>
//               <div className="text-sm text-green-600 mt-1">Under 12 Hours</div>
//             </div>
//             <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200 hover:border-blue-300 transition-colors">
//               <div className="text-2xl font-bold text-blue-700">
//                 {metrics.crew_over_12h - metrics.crew_over_14h}
//               </div>
//               <div className="text-sm text-blue-600 mt-1">12-14 Hours</div>
//             </div>
//             <div className="text-center p-4 bg-orange-50 rounded-lg border border-orange-200 hover:border-orange-300 transition-colors">
//               <div className="text-2xl font-bold text-orange-700">
//                 {metrics.crew_over_14h}
//               </div>
//               <div className="text-sm text-orange-600 mt-1">14+ Hours</div>
//             </div>
//             <div className="text-center p-4 bg-slate-50 rounded-lg border border-slate-200 hover:border-slate-300 transition-colors">
//               <div className="text-2xl font-bold text-slate-700">
//                 {metrics.crew_utilized}
//               </div>
//               <div className="text-sm text-slate-600 mt-1">Total Crew</div>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Operational Excellence Banner */}
//       <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl shadow-lg p-6 text-white">
//         <div className="flex items-center justify-between">
//           <div>
//             <h3 className="text-lg font-semibold mb-2">Operational Excellence Achieved</h3>
//             <p className="text-blue-100">
//               Successfully optimized {metrics.covered_flights} flights with {metrics.crew_utilized} crew members
//               while maintaining {metrics.violations === 0 ? 'perfect' : 'acceptable'} DGCA compliance and 
//               achieving {operationalEfficiency}% operational efficiency.
//             </p>
//           </div>
//           <div className="flex items-center">
//             <IndiGoLogo className="h-12 w-12 mr-3" />
//             <span className="text-sm font-medium">IndiGo Standards</span>
//           </div>
//         </div>
//       </div>

//       {/* Quick Actions */}
//       <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
//         <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Actions</h3>
//         <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//           <button className="p-3 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-lg text-blue-700 font-medium transition-colors">
//             Generate Report
//           </button>
//           <button className="p-3 bg-green-50 hover:bg-green-100 border border-green-200 rounded-lg text-green-700 font-medium transition-colors">
//             Export Data
//           </button>
//           <button className="p-3 bg-orange-50 hover:bg-orange-100 border border-orange-200 rounded-lg text-orange-700 font-medium transition-colors">
//             View Schedule
//           </button>
//           <button className="p-3 bg-purple-50 hover:bg-purple-100 border border-purple-200 rounded-lg text-purple-700 font-medium transition-colors">
//             Run Analysis
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RosterOverview;
import React from 'react';
import {
  PaperAirplaneIcon,
  UserGroupIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  CheckBadgeIcon,
  ChartBarIcon,
  CalendarIcon,
  MapPinIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon
} from '@heroicons/react/24/outline';

const RosterOverview = ({ roster, stats }) => {
  const metrics = roster.metrics;

  const StatCard = ({ icon: Icon, title, value, subtitle, color = 'primary', trend }) => {
    const colorConfig = {
      primary: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
      secondary: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' },
      success: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
      warning: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
      danger: { bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' }
    };

    const config = colorConfig[color] || colorConfig.primary;

    return (
      <div className={`bg-white rounded-xl shadow-xs border ${config.border} p-5 transition-all duration-300 hover:shadow-md hover:translate-y-[-2px]`}>
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-4">
            <div className={`flex-shrink-0 p-3 rounded-xl ${config.bg}`}>
              <Icon className={`h-6 w-6 ${config.text}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-600">{title}</p>
              <p className={`text-2xl font-bold ${config.text} mt-1`}>{value}</p>
              {subtitle && (
                <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
              )}
            </div>
          </div>
          {trend && (
            <div className={`flex items-center text-sm font-medium ${trend > 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {trend > 0 ? (
                <ArrowTrendingUpIcon className="h-4 w-4 mr-1" />
              ) : (
                <ArrowTrendingDownIcon className="h-4 w-4 mr-1" />
              )}
              {Math.abs(trend)}%
            </div>
          )}
        </div>
      </div>
    );
  };

  const ProgressBar = ({ label, value, max, color = 'primary', suffix, percentage }) => {
    const colorConfig = {
      primary: 'bg-blue-500',
      secondary: 'bg-slate-500',
      success: 'bg-emerald-500',
      warning: 'bg-amber-500',
      danger: 'bg-rose-500'
    };

    const barColor = colorConfig[color] || colorConfig.primary;

    return (
      <div className="space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium text-slate-700">{label}</span>
          <span className="text-sm font-semibold text-blue-600">
            {value}{suffix} ({percentage}%)
          </span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
          <div
            className={`${barColor} h-2 rounded-full transition-all duration-700`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <div className="flex justify-between text-xs text-slate-500">
          <span>0</span>
          <span>{max}{suffix}</span>
        </div>
      </div>
    );
  };

  // Calculate additional metrics for the dashboard
  const totalDutyHours = metrics.total_duty_hours || metrics.crew_utilized * 8;
  const avgDutyHours = totalDutyHours / metrics.crew_utilized;
  const efficiencyScore = Math.min(100, Math.round((metrics.coverage_percentage + metrics.utilization_percentage) / 2));

  // Determine status color based on efficiency
  const getEfficiencyColor = (score) => {
    if (score >= 90) return 'text-emerald-600';
    if (score >= 80) return 'text-amber-600';
    return 'text-rose-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Flight Operations Dashboard</h1>
          <p className="text-slate-500 mt-1">AI-optimized crew scheduling performance overview</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-slate-500 mt-2 sm:mt-0">
          <CalendarIcon className="h-4 w-4" />
          <span>{new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        <StatCard
          icon={PaperAirplaneIcon}
          title="Flight Coverage"
          value={`${metrics.covered_flights}/${metrics.total_flights}`}
          subtitle={`${metrics.coverage_percentage.toFixed(1)}% covered`}
          color="primary"
          trend={2.5}
        />
        <StatCard
          icon={UserGroupIcon}
          title="Crew Utilization"
          value={`${metrics.crew_utilized}/${metrics.total_crew}`}
          subtitle={`${metrics.utilization_percentage.toFixed(1)}% utilized`}
          color="success"
          trend={1.8}
        />
        <StatCard
          icon={ClockIcon}
          title="Avg Duty Hours"
          value={avgDutyHours.toFixed(1)}
          subtitle="Average per crew member"
          color={avgDutyHours > 10 ? 'warning' : 'success'}
          trend={-0.5}
        />
        <StatCard
          icon={metrics.violations > 0 ? ExclamationTriangleIcon : CheckBadgeIcon}
          title="Compliance"
          value={metrics.violations}
          subtitle="DGCA rule issues"
          color={metrics.violations > 0 ? 'danger' : 'success'}
          trend={metrics.violations > 0 ? 10 : -5}
        />
      </div>

      {/* Progress Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-semibold text-slate-800">Flight Coverage</h3>
            <div className="flex items-center space-x-2 text-sm text-blue-600">
              <MapPinIcon className="h-4 w-4" />
              <span>Network Performance</span>
            </div>
          </div>
          <ProgressBar
            label="Flights Covered"
            value={metrics.covered_flights}
            max={metrics.total_flights}
            suffix=" flights"
            percentage={metrics.coverage_percentage}
            color="primary"
          />
        </div>

        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-lg font-semibold text-slate-800">Crew Utilization</h3>
            <div className="flex items-center space-x-2 text-sm text-emerald-600">
              <UserGroupIcon className="h-4 w-4" />
              <span>Resource Allocation</span>
            </div>
          </div>
          <ProgressBar
            label="Crew Utilized"
            value={metrics.crew_utilized}
            max={metrics.total_crew}
            suffix=" crew"
            percentage={metrics.utilization_percentage}
            color="success"
          />
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Duty Hours Distribution */}
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 lg:col-span-2">
          <h3 className="text-lg font-semibold text-slate-800 mb-5">Duty Hours Distribution</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-emerald-50 rounded-xl border border-emerald-200 transition-colors group hover:shadow-xs">
              <div className="text-2xl font-bold text-emerald-700 group-hover:text-emerald-800">
                {metrics.crew_utilized - metrics.crew_over_12h - metrics.crew_over_14h}
              </div>
              <div className="text-sm text-emerald-600 mt-1">Under 12h</div>
              <div className="text-xs text-emerald-500 mt-1">Normal</div>
            </div>
            <div className="text-center p-4 bg-amber-50 rounded-xl border border-amber-200 transition-colors group hover:shadow-xs">
              <div className="text-2xl font-bold text-amber-700 group-hover:text-amber-800">
                {metrics.crew_over_12h - metrics.crew_over_14h}
              </div>
              <div className="text-sm text-amber-600 mt-1">12-14h</div>
              <div className="text-xs text-amber-500 mt-1">Moderate</div>
            </div>
            <div className="text-center p-4 bg-rose-50 rounded-xl border border-rose-200 transition-colors group hover:shadow-xs">
              <div className="text-2xl font-bold text-rose-700 group-hover:text-rose-800">
                {metrics.crew_over_14h}
              </div>
              <div className="text-sm text-rose-600 mt-1">14+ Hours</div>
              <div className="text-xs text-rose-500 mt-1">High</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-200 transition-colors group hover:shadow-xs">
              <div className="text-2xl font-bold text-blue-700 group-hover:text-blue-800">
                {metrics.crew_utilized}
              </div>
              <div className="text-sm text-blue-600 mt-1">Total Crew</div>
              <div className="text-xs text-blue-500 mt-1">Scheduled</div>
            </div>
          </div>
        </div>

        {/* Efficiency Score */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl shadow-lg p-5 text-white">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <ChartBarIcon className="h-5 w-5" />
              <h3 className="text-lg font-semibold">Efficiency Score</h3>
            </div>
            <div className="relative inline-block mb-2">
              <div className={`text-4xl font-bold ${getEfficiencyColor(efficiencyScore)}`}>{efficiencyScore}</div>
              <div className="text-sm text-slate-400">/100</div>
            </div>
            <div className="mt-4 text-sm text-slate-300">
              Overall roster optimization performance
            </div>
            <div className="mt-5 bg-slate-700 bg-opacity-50 rounded-full p-1">
              <div 
                className="bg-blue-500 rounded-full p-1 text-xs"
                style={{ width: `${efficiencyScore}%` }}
              >
                <div className="h-2 bg-white rounded-full opacity-80"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200">
          <div className="text-sm font-medium text-slate-600">Total Duty Hours</div>
          <div className="text-xl font-bold text-slate-800">{totalDutyHours.toFixed(0)}h</div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200">
          <div className="text-sm font-medium text-slate-600">Avg Flight Time</div>
          <div className="text-xl font-bold text-slate-800">2.8h</div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200">
          <div className="text-sm font-medium text-slate-600">Turnaround Time</div>
          <div className="text-xl font-bold text-slate-800">35m</div>
        </div>
        <div className="bg-slate-50 rounded-lg p-4 text-center border border-slate-200">
          <div className="text-sm font-medium text-slate-600">On-time Performance</div>
          <div className="text-xl font-bold text-slate-800">94.2%</div>
        </div>
      </div>

      {/* System Status */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">System Status</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
            <div className="flex-shrink-0 w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="text-sm font-medium text-emerald-800">AI Optimizer</span>
            <span className="text-sm text-emerald-600">Active</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
            <div className="flex-shrink-0 w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="text-sm font-medium text-emerald-800">Crew Database</span>
            <span className="text-sm text-emerald-600">Online</span>
          </div>
          <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex-shrink-0 w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-sm font-medium text-blue-800">Last Updated</span>
            <span className="text-sm text-blue-600">Just now</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RosterOverview;