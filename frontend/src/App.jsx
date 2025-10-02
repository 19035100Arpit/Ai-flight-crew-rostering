// import React, { useState, useEffect } from 'react';
// import { 
//   ChartBarIcon, 
//   UserGroupIcon, 
//   PaperAirplaneIcon, 
//   ExclamationTriangleIcon,
//   ArrowDownTrayIcon,
//   Bars3Icon,
//   XMarkIcon
// } from '@heroicons/react/24/outline';

// import RosterOverview from './components/RosterOverview';
// import FlightSchedule from './components/FlightSchedule';
// import CrewView from './components/CrewView';
// import SystemStats from './components/SystemStats';
// import DisruptionSimulator from './components/DisruptionSimulator';

// const API_BASE = 'http://localhost:8000';

// function App() {
//   const [roster, setRoster] = useState(null);
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState('overview');

//   const navigation = [
//     { id: 'overview', name: 'Dashboard', icon: ChartBarIcon },
//     { id: 'flights', name: 'Flight Schedule', icon: PaperAirplaneIcon },
//     { id: 'crew', name: 'Crew View', icon: UserGroupIcon },
//     { id: 'stats', name: 'Statistics', icon: ChartBarIcon },
//     { id: 'disrupt', name: 'Disruption Sim', icon: ExclamationTriangleIcon },
//   ];

//   const fetchRoster = async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const response = await fetch(`${API_BASE}/api/roster`);
//       if (response.ok) {
//         const data = await response.json();
//         setRoster(data);
//         console.log("roster:  ",data)
//       } else {
//         setError('No roster available. Generate one first.');
//       }
//     } catch (err) {
//       setError('Failed to fetch roster');
//     }
//     setLoading(false);
//   };

//   const fetchStats = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/api/stats`);
//       if (response.ok) {
//         const data = await response.json();
//         setStats(data);
//       }
//     } catch (err) {
//       console.error('Failed to fetch stats:', err);
//     }
//   };

//   const generateRoster = async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const response = await fetch(`${API_BASE}/api/generate-roster`, {
//         method: 'POST'
//       });
//       if (response.ok) {
//         await fetchRoster();
//         await fetchStats();
//       } else {
//         setError('Failed to generate roster');
//       }
//     } catch (err) {
//       setError('Failed to generate roster');
//     }
//     setLoading(false);
//   };

//   useEffect(() => {
//     fetchStats();
//     fetchRoster();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-100">
//       {/* Header */}
//       <header className="bg-white shadow-sm border-b border-gray-200">
//         <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between h-16">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <div className="flex items-center space-x-2">
//                   <PaperAirplaneIcon className="h-8 w-8 text-indigo-600 transform rotate-45" />
//                   <span className="text-2xl font-bold text-gray-900">IndiGo</span>
//                   <span className="text-2xl font-light text-gray-600">Crew Rostering</span>
//                 </div>
//               </div>
//             </div>

//             {/* Desktop Navigation */}
//             <div className="hidden md:flex items-center space-x-8">
//               {navigation.map((item) => (
//                 <button
//                   key={item.name}
//                   onClick={() => setActiveTab(item.id)}
//                   className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
//                     activeTab === item.id
//                       ? 'text-indigo-600 bg-indigo-50 border-b-2 border-indigo-600'
//                       : 'text-gray-500 hover:text-indigo-600 hover:bg-indigo-50'
//                   }`}
//                 >
//                   {item.name}
//                 </button>
//               ))}
//             </div>

//             <div className="flex items-center space-x-4">
//               <button
//                 onClick={generateRoster}
//                 disabled={loading}
//                 className="hidden md:flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 disabled:opacity-50"
//               >
//                 {loading ? (
//                   <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                 ) : (
//                   <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
//                 )}
//                 {roster ? 'Regenerate' : 'Generate Roster'}
//               </button>

//               {/* Mobile menu button */}
//               <button
//                 onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                 className="md:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
//               >
//                 {mobileMenuOpen ? (
//                   <XMarkIcon className="h-6 w-6" />
//                 ) : (
//                   <Bars3Icon className="h-6 w-6" />
//                 )}
//               </button>
//             </div>
//           </div>
//         </nav>

//         {/* Mobile Navigation */}
//         {mobileMenuOpen && (
//           <div className="md:hidden bg-white border-t border-gray-200">
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {navigation.map((item) => (
//                 <button
//                   key={item.name}
//                   onClick={() => {
//                     setActiveTab(item.id);
//                     setMobileMenuOpen(false);
//                   }}
//                   className={`w-full text-left block px-3 py-2 rounded-md text-base font-medium transition-all duration-200 ${
//                     activeTab === item.id
//                       ? 'text-indigo-600 bg-indigo-50'
//                       : 'text-gray-500 hover:text-indigo-600 hover:bg-indigo-50'
//                   }`}
//                 >
//                   {item.name}
//                 </button>
//               ))}
//               <button
//                 onClick={generateRoster}
//                 disabled={loading}
//                 className="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 transition-all duration-200 disabled:opacity-50"
//               >
//                 {loading ? 'Generating...' : 'Generate Roster'}
//               </button>
//             </div>
//           </div>
//         )}
//       </header>

//       {/* Main Content */}
//       <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
//         {error && (
//           <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded">
//             <div className="flex">
//               <div className="flex-shrink-0">
//                 <ExclamationTriangleIcon className="h-5 w-5 text-red-400" />
//               </div>
//               <div className="ml-3">
//                 <p className="text-sm text-red-700">{error}</p>
//               </div>
//             </div>
//           </div>
//         )}

//         {!roster ? (
//           <div className="text-center py-12">
//             <PaperAirplaneIcon className="mx-auto h-12 w-12 text-gray-400" />
//             <h3 className="mt-2 text-sm font-medium text-gray-900">No roster available</h3>
//             <p className="mt-1 text-sm text-gray-500">Get started by generating your first AI-optimized crew roster.</p>
//             <div className="mt-6">
//               <button
//                 onClick={generateRoster}
//                 disabled={loading}
//                 className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 disabled:opacity-50"
//               >
//                 {loading ? (
//                   <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                 ) : (
//                   <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
//                 )}
//                 Generate Roster
//               </button>
//             </div>
//           </div>
//         ) : (
//           <>
//             {activeTab === 'overview' && <RosterOverview roster={roster} stats={stats} />}
//             {activeTab === 'flights' && <FlightSchedule roster={roster} />}
//             {activeTab === 'crew' && <CrewView roster={roster} />}
//             {activeTab === 'stats' && <SystemStats stats={stats} />}
//             {activeTab === 'disrupt' && <DisruptionSimulator onDisruption={fetchRoster} />}
//           </>
//         )}
//       </main>

//       {/* Footer */}
//       <footer className="bg-white border-t border-gray-200 mt-12">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-2">
//               <PaperAirplaneIcon className="h-6 w-6 text-indigo-600 transform rotate-45" />
//               <span className="text-lg font-bold text-gray-900">IndiGo</span>
//               <span className="text-lg text-gray-600">Crew Rostering System</span>
//             </div>
//             <p className="text-sm text-gray-500">AI-Powered Crew Optimization</p>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default App;
// import React, { useState, useEffect } from 'react';
// import { 
//   ChartBarIcon, 
//   UserGroupIcon, 
//   PaperAirplaneIcon, 
//   ExclamationTriangleIcon,
//   ArrowDownTrayIcon,
//   Bars3Icon,
//   XMarkIcon,
//   Cog6ToothIcon,
//   BellIcon
// } from '@heroicons/react/24/outline';

// import RosterOverview from './components/RosterOverview';
// import FlightSchedule from './components/FlightSchedule';
// import CrewView from './components/CrewView';
// import SystemStats from './components/SystemStats';
// import DisruptionSimulator from './components/DisruptionSimulator';

// const API_BASE = 'http://localhost:8000';

// function App() {
//   const [roster, setRoster] = useState(null);
//   const [stats, setStats] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
//   const [activeTab, setActiveTab] = useState('overview');
//   const [notifications, setNotifications] = useState([]);

//   const navigation = [
//     { id: 'overview', name: 'Dashboard', icon: ChartBarIcon },
//     { id: 'flights', name: 'Timings & Routes', icon: PaperAirplaneIcon },
//     { id: 'crew', name: 'Crew View', icon: UserGroupIcon },
//     { id: 'stats', name: 'Statistics', icon: ChartBarIcon },
//     { id: 'disrupt', name: 'Disruption Sim', icon: ExclamationTriangleIcon },
//   ];

//   const fetchRoster = async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const response = await fetch(`${API_BASE}/api/roster`);
//       if (response.ok) {
//         const data = await response.json();
//         setRoster(data);
//         console.log("roster:  ", data);
        
//         // Add notification for successful fetch
//         addNotification('Roster loaded successfully', 'success');
//       } else {
//         setError('No roster available. Generate one first.');
//         addNotification('No roster available', 'error');
//       }
//     } catch (err) {
//       setError('Failed to fetch roster');
//       addNotification('Failed to fetch roster', 'error');
//     }
//     setLoading(false);
//   };

//   const fetchStats = async () => {
//     try {
//       const response = await fetch(`${API_BASE}/api/stats`);
//       if (response.ok) {
//         const data = await response.json();
//         setStats(data);
//       }
//     } catch (err) {
//       console.error('Failed to fetch stats:', err);
//     }
//   };

//   const generateRoster = async () => {
//     setLoading(true);
//     setError('');
//     try {
//       const response = await fetch(`${API_BASE}/api/generate-roster`, {
//         method: 'POST'
//       });
//       if (response.ok) {
//         await fetchRoster();
//         await fetchStats();
//         addNotification('Roster generated successfully', 'success');
//       } else {
//         setError('Failed to generate roster');
//         addNotification('Failed to generate roster', 'error');
//       }
//     } catch (err) {
//       setError('Failed to generate roster');
//       addNotification('Failed to generate roster', 'error');
//     }
//     setLoading(false);
//   };

//   const addNotification = (message, type = 'info') => {
//     const id = Date.now();
//     const newNotification = { id, message, type };
//     setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
    
//     // Auto remove after 5 seconds
//     setTimeout(() => {
//       setNotifications(prev => prev.filter(n => n.id !== id));
//     }, 5000);
//   };

//   useEffect(() => {
//     fetchStats();
//     fetchRoster();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
//       {/* Header */}
//       <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
//         <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="flex justify-between h-16">
//             <div className="flex items-center">
//               <div className="flex-shrink-0">
//                 <div className="flex items-center space-x-2">
//                   <div className="relative">
//                     <PaperAirplaneIcon className="h-8 w-8 text-indigo-600 transform rotate-45" />
//                     <div className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full border-2 border-white"></div>
//                   </div>
//                   <div className="flex flex-col">
//                     <span className="text-xl font-bold text-gray-900">IndiGo</span>
//                     <span className="text-xs font-light text-gray-500">Crew Rostering</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Desktop Navigation */}
//             <div className="hidden md:flex items-center space-x-1">
//               {navigation.map((item) => {
//                 const Icon = item.icon;
//                 return (
//                   <button
//                     key={item.name}
//                     onClick={() => setActiveTab(item.id)}
//                     className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
//                       activeTab === item.id
//                         ? 'text-indigo-700 bg-indigo-50 shadow-sm'
//                         : 'text-gray-600 hover:text-indigo-700 hover:bg-indigo-50'
//                     }`}
//                   >
//                     <Icon className="h-5 w-5 mr-2" />
//                     {item.name}
//                   </button>
//                 );
//               })}
//             </div>

//             <div className="flex items-center space-x-3">
//               <button className="p-2 text-gray-500 hover:text-indigo-600 rounded-full hover:bg-indigo-50 transition-all">
//                 <BellIcon className="h-5 w-5" />
//               </button>
              
//               <button className="p-2 text-gray-500 hover:text-indigo-600 rounded-full hover:bg-indigo-50 transition-all">
//                 <Cog6ToothIcon className="h-5 w-5" />
//               </button>

//               <button
//                 onClick={generateRoster}
//                 disabled={loading}
//                 className="hidden md:flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 disabled:opacity-50"
//               >
//                 {loading ? (
//                   <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                 ) : (
//                   <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
//                 )}
//                 {roster ? 'Regenerate' : 'Generate Roster'}
//               </button>

//               {/* Mobile menu button */}
//               <button
//                 onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
//                 className="md:hidden p-2 rounded-md text-gray-500 hover:text-indigo-600 hover:bg-indigo-50"
//               >
//                 {mobileMenuOpen ? (
//                   <XMarkIcon className="h-6 w-6" />
//                 ) : (
//                   <Bars3Icon className="h-6 w-6" />
//                 )}
//               </button>
//             </div>
//           </div>
//         </nav>

//         {/* Mobile Navigation */}
//         {mobileMenuOpen && (
//           <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
//             <div className="px-2 pt-2 pb-3 space-y-1">
//               {navigation.map((item) => {
//                 const Icon = item.icon;
//                 return (
//                   <button
//                     key={item.name}
//                     onClick={() => {
//                       setActiveTab(item.id);
//                       setMobileMenuOpen(false);
//                     }}
//                     className={`w-full flex items-center px-3 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
//                       activeTab === item.id
//                         ? 'text-indigo-700 bg-indigo-50'
//                         : 'text-gray-600 hover:text-indigo-700 hover:bg-indigo-50'
//                     }`}
//                   >
//                     <Icon className="h-5 w-5 mr-3" />
//                     {item.name}
//                   </button>
//                 );
//               })}
//               <button
//                 onClick={generateRoster}
//                 disabled={loading}
//                 className="w-full flex items-center justify-center px-3 py-3 rounded-lg text-base font-medium text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 transition-all duration-200 disabled:opacity-50 mt-2"
//               >
//                 {loading ? (
//                   <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                 ) : (
//                   <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
//                 )}
//                 {roster ? 'Regenerate' : 'Generate Roster'}
//               </button>
//             </div>
//           </div>
//         )}
//       </header>

//       {/* Notification Container */}
//       <div className="fixed top-20 right-4 z-50 space-y-2">
//         {notifications.map((notification) => (
//           <div
//             key={notification.id}
//             className={`flex items-center p-4 w-80 rounded-lg shadow-lg transform transition-all duration-300 ${
//               notification.type === 'error' 
//                 ? 'bg-red-50 text-red-800 border-l-4 border-red-500' 
//                 : notification.type === 'success'
//                 ? 'bg-green-50 text-green-800 border-l-4 border-green-500'
//                 : 'bg-blue-50 text-blue-800 border-l-4 border-blue-500'
//             }`}
//           >
//             {notification.type === 'error' ? (
//               <ExclamationTriangleIcon className="h-6 w-6 mr-3 flex-shrink-0" />
//             ) : notification.type === 'success' ? (
//               <svg className="h-6 w-6 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
//               </svg>
//             ) : (
//               <BellIcon className="h-6 w-6 mr-3 flex-shrink-0" />
//             )}
//             <span className="text-sm font-medium">{notification.message}</span>
//           </div>
//         ))}
//       </div>

//       {/* Main Content */}
//       <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
//         {error && (
//           <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-lg flex items-center">
//             <div className="flex-shrink-0">
//               <ExclamationTriangleIcon className="h-5 w-5 text-red-400" />
//             </div>
//             <div className="ml-3">
//               <p className="text-sm text-red-700">{error}</p>
//             </div>
//           </div>
//         )}

//         {!roster ? (
//           <div className="text-center py-16">
//             <div className="mx-auto h-24 w-24 rounded-full bg-indigo-50 flex items-center justify-center mb-6">
//               <PaperAirplaneIcon className="h-12 w-12 text-indigo-400" />
//             </div>
//             <h3 className="text-lg font-medium text-gray-900 mb-2">No roster available</h3>
//             <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
//               Get started by generating your first AI-optimized crew roster with our advanced scheduling system.
//             </p>
//             <div>
//               <button
//                 onClick={generateRoster}
//                 disabled={loading}
//                 className="inline-flex items-center px-5 py-3 border border-transparent shadow-sm text-base font-medium rounded-lg text-white bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 disabled:opacity-50"
//               >
//                 {loading ? (
//                   <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
//                 ) : (
//                   <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
//                 )}
//                 Generate Roster
//               </button>
//             </div>
//           </div>
//         ) : (
//           <>
//             <div className="mb-6">
//               <h1 className="text-2xl font-bold text-gray-900 capitalize">{activeTab.replace('-', ' ')}</h1>
//               <p className="text-sm text-gray-500 mt-1">
//                 {activeTab === 'overview' && 'Summary of your current crew roster and key metrics'}
//                 {activeTab === 'flights' && 'View and manage scheduled flights and assignments'}
//                 {activeTab === 'crew' && 'Detailed information about crew members and their schedules'}
//                 {activeTab === 'stats' && 'Performance statistics and system analytics'}
//                 {activeTab === 'disrupt' && 'Simulate disruptions and test contingency plans'}
//               </p>
//             </div>
            
//             {activeTab === 'overview' && <RosterOverview roster={roster} stats={stats} />}
//             {activeTab === 'flights' && <FlightSchedule roster={roster} />}
//             {activeTab === 'crew' && <CrewView roster={roster} />}
//             {activeTab === 'stats' && <SystemStats stats={stats} />}
//             {activeTab === 'disrupt' && <DisruptionSimulator onDisruption={fetchRoster} />}
//           </>
//         )}
//       </main>

//       {/* Footer */}
//       <footer className="bg-white border-t border-gray-200 mt-12">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
//           <div className="md:flex md:items-center md:justify-between">
//             <div className="flex items-center space-x-2">
//               <PaperAirplaneIcon className="h-5 w-5 text-indigo-600 transform rotate-45" />
//               <span className="text-sm font-medium text-gray-900">IndiGo</span>
//               <span className="text-sm text-gray-500">Crew Rostering System</span>
//             </div>
//             <div className="mt-4 md:mt-0">
//               <p className="text-sm text-gray-500">AI-Powered Crew Optimization • v1.2.0</p>
//             </div>
//           </div>
//         </div>
//       </footer>
//     </div>
//   );
// }

// export default App;
import React, { useState, useEffect } from 'react';
import { 
  ChartBarIcon, 
  UserGroupIcon, 
  ExclamationTriangleIcon,
  ArrowDownTrayIcon,
  Bars3Icon,
  XMarkIcon,
  Cog6ToothIcon,
  BellIcon,
  CalendarIcon,
  ChartPieIcon
} from '@heroicons/react/24/outline';

import RosterOverview from './components/RosterOverview';
import FlightSchedule from './components/FlightSchedule';
import CrewView from './components/CrewView';
import SystemStats from './components/SystemStats';
import DisruptionSimulator from './components/DisruptionSimulator';

// Custom Flight Icon Component
const FlightIcon = ({ className }) => (
  <svg 
    className={className} 
    viewBox="0 0 24 24" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path 
      d="M10.5 19.5L12 22L13.5 19.5L22 16.5L13.5 13.5L12 10.5L10.5 13.5L2 16.5L10.5 19.5Z" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
    <path 
      d="M10.5 13.5L13.5 13.5" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    />
  </svg>
);

// Custom IndiGo Logo Component
const IndiGoLogo = ({ className = "h-8 w-8" }) => (
  <svg className={className} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="16" cy="16" r="16" fill="#1E40AF"/>
    <path d="M21.5 10.5L10.5 21.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M21.5 21.5L10.5 10.5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M16 7V25" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    <path d="M25 16H7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const API_BASE = 'http://localhost:8000';

function App() {
  const [roster, setRoster] = useState(null);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [notifications, setNotifications] = useState([]);

  const navigation = [
    { id: 'overview', name: 'Dashboard', icon: ChartPieIcon },
    { id: 'flights', name: 'Timings & Routes', icon: FlightIcon },
    { id: 'crew', name: 'Crew View', icon: UserGroupIcon },
    { id: 'stats', name: 'Statistics', icon: ChartBarIcon },
    { id: 'disrupt', name: 'Disruption Sim', icon: ExclamationTriangleIcon },
  ];

  const fetchRoster = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/api/roster`);
      if (response.ok) {
        const data = await response.json();
        setRoster(data);
        console.log("roster:  ", data);
        
        // Add notification for successful fetch
        addNotification('Roster loaded successfully', 'success');
      } else {
        setError('No roster available. Generate one first.');
        addNotification('No roster available', 'error');
      }
    } catch (err) {
      setError('Failed to fetch roster');
      addNotification('Failed to fetch roster', 'error');
    }
    setLoading(false);
  };

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE}/api/stats`);
      if (response.ok) {
        const data = await response.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Failed to fetch stats:', err);
    }
  };

  const generateRoster = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`${API_BASE}/api/generate-roster`, {
        method: 'POST'
      });
      if (response.ok) {
        await fetchRoster();
        await fetchStats();
        addNotification('Roster generated successfully', 'success');
      } else {
        setError('Failed to generate roster');
        addNotification('Failed to generate roster', 'error');
      }
    } catch (err) {
      setError('Failed to generate roster');
      addNotification('Failed to generate roster', 'error');
    }
    setLoading(false);
  };

  const addNotification = (message, type = 'info') => {
    const id = Date.now();
    const newNotification = { id, message, type };
    setNotifications(prev => [newNotification, ...prev.slice(0, 4)]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 5000);
  };

  useEffect(() => {
    fetchStats();
    fetchRoster();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-10">
        <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <IndiGoLogo className="h-9 w-9" />
                    <div className="absolute -top-1 -right-1 h-3 w-3 bg-emerald-400 rounded-full border-2 border-white"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xl font-bold text-slate-900">IndiGo</span>
                    <span className="text-xs font-light text-slate-500">Crew Rostering</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === item.id
                        ? 'text-blue-700 bg-blue-50 shadow-sm'
                        : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-2" />
                    {item.name}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center space-x-3">
              <button className="p-2 text-slate-500 hover:text-blue-600 rounded-full hover:bg-blue-50 transition-all relative">
                <BellIcon className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
              </button>
              
              <button className="p-2 text-slate-500 hover:text-blue-600 rounded-full hover:bg-blue-50 transition-all">
                <Cog6ToothIcon className="h-5 w-5" />
              </button>

              <button
                onClick={generateRoster}
                disabled={loading}
                className="hidden md:flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : (
                  <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                )}
                {roster ? 'Regenerate' : 'Generate Roster'}
              </button>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-md text-slate-500 hover:text-blue-600 hover:bg-blue-50"
              >
                {mobileMenuOpen ? (
                  <XMarkIcon className="h-6 w-6" />
                ) : (
                  <Bars3Icon className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`w-full flex items-center px-3 py-3 rounded-lg text-base font-medium transition-all duration-200 ${
                      activeTab === item.id
                        ? 'text-blue-700 bg-blue-50'
                        : 'text-slate-600 hover:text-blue-700 hover:bg-blue-50'
                    }`}
                  >
                    <Icon className="h-5 w-5 mr-3" />
                    {item.name}
                  </button>
                );
              })}
              <button
                onClick={generateRoster}
                disabled={loading}
                className="w-full flex items-center justify-center px-3 py-3 rounded-lg text-base font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 transition-all duration-200 disabled:opacity-50 mt-2"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                ) : (
                  <ArrowDownTrayIcon className="h-4 w-4 mr-2" />
                )}
                {roster ? 'Regenerate' : 'Generate Roster'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Notification Container */}
      <div className="fixed top-20 right-4 z-50 space-y-2">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`flex items-center p-4 w-80 rounded-lg shadow-lg transform transition-all duration-300 ${
              notification.type === 'error' 
                ? 'bg-red-50 text-red-800 border-l-4 border-red-500' 
                : notification.type === 'success'
                ? 'bg-green-50 text-green-800 border-l-4 border-green-500'
                : 'bg-blue-50 text-blue-800 border-l-4 border-blue-500'
            }`}
          >
            {notification.type === 'error' ? (
              <ExclamationTriangleIcon className="h-6 w-6 mr-3 flex-shrink-0" />
            ) : notification.type === 'success' ? (
              <svg className="h-6 w-6 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <BellIcon className="h-6 w-6 mr-3 flex-shrink-0" />
            )}
            <span className="text-sm font-medium">{notification.message}</span>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-lg flex items-center">
            <div className="flex-shrink-0">
              <ExclamationTriangleIcon className="h-5 w-5 text-red-400" />
            </div>
            <div className="ml-3">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        )}

        {!roster ? (
          <div className="text-center py-16">
            <div className="mx-auto h-24 w-24 rounded-full bg-blue-50 flex items-center justify-center mb-6">
              <FlightIcon className="h-12 w-12 text-blue-500" />
            </div>
            <h3 className="text-lg font-medium text-slate-900 mb-2">No roster available</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
              Get started by generating your first AI-optimized crew roster with our advanced scheduling system.
            </p>
            <div>
              <button
                onClick={generateRoster}
                disabled={loading}
                className="inline-flex items-center px-5 py-3 border border-transparent shadow-sm text-base font-medium rounded-lg text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-200 disabled:opacity-50"
              >
                {loading ? (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                ) : (
                  <ArrowDownTrayIcon className="h-5 w-5 mr-2" />
                )}
                Generate Roster
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 capitalize">{activeTab.replace('-', ' ')}</h1>
                <p className="text-sm text-slate-500 mt-1">
                  {activeTab === 'overview' && 'Summary of your current crew roster and key metrics'}
                  {activeTab === 'flights' && 'View and manage scheduled flights and assignments'}
                  {activeTab === 'crew' && 'Detailed information about crew members and their schedules'}
                  {activeTab === 'stats' && 'Performance statistics and system analytics'}
                  {activeTab === 'disrupt' && 'Simulate disruptions and test contingency plans'}
                </p>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-500">
                <CalendarIcon className="h-4 w-4" />
                <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
              </div>
            </div>
            
            {activeTab === 'overview' && <RosterOverview roster={roster} stats={stats} />}
            {activeTab === 'flights' && <FlightSchedule roster={roster} />}
            {activeTab === 'crew' && <CrewView roster={roster} />}
            {activeTab === 'stats' && <SystemStats stats={stats} />}
            {activeTab === 'disrupt' && <DisruptionSimulator onDisruption={fetchRoster} />}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="flex items-center space-x-2">
              <IndiGoLogo className="h-5 w-5" />
              <span className="text-sm font-medium text-slate-900">IndiGo</span>
              <span className="text-sm text-slate-500">Crew Rostering System</span>
            </div>
            <div className="mt-4 md:mt-0">
              <p className="text-sm text-slate-500">AI-Powered Crew Optimization • v1.2.0</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;