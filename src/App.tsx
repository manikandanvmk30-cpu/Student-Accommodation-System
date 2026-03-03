import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Home, 
  CreditCard, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Menu, 
  X, 
  Search, 
  Bell, 
  Moon, 
  Sun, 
  TrendingUp, 
  TrendingDown, 
  ChevronRight, 
  MoreVertical,
  Filter,
  Download,
  Eye,
  Lock,
  Mail,
  User
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utility ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Mock Data ---
const REVENUE_DATA = [
  { name: 'Jan', revenue: 4000 },
  { name: 'Feb', revenue: 3000 },
  { name: 'Mar', revenue: 2000 },
  { name: 'Apr', revenue: 2780 },
  { name: 'May', revenue: 1890 },
  { name: 'Jun', revenue: 2390 },
  { name: 'Jul', revenue: 3490 },
];

const OCCUPANCY_DATA = [
  { name: 'Occupied', value: 400 },
  { name: 'Available', value: 100 },
  { name: 'Maintenance', value: 50 },
];

const COLORS = ['#1E3A8A', '#10B981', '#F59E0B'];

const STUDENTS = [
  { id: 'S001', name: 'Alex Johnson', room: '101A', status: 'Paid', date: '2024-03-01', email: 'alex@example.com', phone: '+1 234 567 890', guardian: 'John Johnson', emergency: '+1 987 654 321' },
  { id: 'S002', name: 'Sarah Miller', room: '204B', status: 'Pending', date: '2024-03-02', email: 'sarah@example.com', phone: '+1 234 567 891', guardian: 'Jane Miller', emergency: '+1 987 654 322' },
  { id: 'S003', name: 'Michael Chen', room: '305C', status: 'Paid', date: '2024-03-03', email: 'michael@example.com', phone: '+1 234 567 892', guardian: 'Li Chen', emergency: '+1 987 654 323' },
  { id: 'S004', name: 'Emma Wilson', room: '102B', status: 'Overdue', date: '2024-02-28', email: 'emma@example.com', phone: '+1 234 567 893', guardian: 'Robert Wilson', emergency: '+1 987 654 324' },
  { id: 'S005', name: 'David Brown', room: '401A', status: 'Paid', date: '2024-03-04', email: 'david@example.com', phone: '+1 234 567 894', guardian: 'Mary Brown', emergency: '+1 987 654 325' },
];

const ROOM_DETAILS = {
  number: '101A',
  type: 'Double Sharing',
  floor: '1st Floor',
  status: 'Occupied',
  roommates: [
    { name: 'Alex Johnson', bed: 'Bed 1' },
    { name: 'James Smith', bed: 'Bed 2' }
  ]
};

const INVOICES = [
  { id: 'INV-001', amount: 1200, status: 'Paid', date: '2024-01-01' },
  { id: 'INV-002', amount: 1200, status: 'Paid', date: '2024-02-01' },
  { id: 'INV-003', amount: 1200, status: 'Pending', date: '2024-03-01' },
];

const COMPLAINTS = [
  { id: 'TKT-101', category: 'Plumbing', description: 'Leaking tap in bathroom', status: 'Resolved', staff: 'John Doe', date: '2024-02-15' },
  { id: 'TKT-102', category: 'Electrical', description: 'Fan not working', status: 'In Progress', staff: 'Jane Smith', date: '2024-03-01' },
  { id: 'TKT-103', category: 'Internet', description: 'Wifi signal weak', status: 'Open', staff: 'Unassigned', date: '2024-03-04' },
];

const NOTIFICATIONS = [
  { id: 1, type: 'Payment', title: 'Fee Reminder', message: 'Your monthly fee for March is due.', date: '2 hours ago', unread: true },
  { id: 2, type: 'Complaint', title: 'Ticket Updated', message: 'Your complaint TKT-102 is now In Progress.', date: '5 hours ago', unread: true },
  { id: 3, type: 'General', title: 'Hostel Meeting', message: 'General meeting tomorrow at 6 PM.', date: '1 day ago', unread: false },
];

// --- Components ---

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.02 }}
    className="glass p-6 rounded-2xl flex flex-col gap-4"
  >
    <div className="flex justify-between items-start">
      <div className="p-3 rounded-xl bg-primary/10 text-primary dark:bg-secondary/20 dark:text-secondary">
        <Icon size={24} />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-sm font-medium",
        trend === 'up' ? "text-accent" : "text-danger"
      )}>
        {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        {change}%
      </div>
    </div>
    <div>
      <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
      <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">{value}</h3>
    </div>
  </motion.div>
);

const SidebarItem = ({ icon: Icon, label, active, onClick, collapsed }: any) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 w-full group",
      active 
        ? "bg-primary text-white shadow-lg shadow-primary/30" 
        : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
    )}
  >
    <Icon size={20} className={cn("shrink-0", active ? "text-white" : "group-hover:text-primary")} />
    {!collapsed && <span className="font-medium whitespace-nowrap">{label}</span>}
  </button>
);

// --- Main Application ---

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      setLoading(false);
    }, 1500);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen animated-gradient flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-5xl grid md:grid-cols-2 glass rounded-2xl overflow-hidden"
        >
          {/* Left Side: Illustration */}
          <div className="hidden md:flex flex-col justify-center p-12 bg-primary/20 backdrop-blur-sm border-r border-white/10">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
              className="mb-8"
            >
              <div className="w-24 h-24 bg-accent rounded-3xl flex items-center justify-center shadow-2xl shadow-accent/40">
                <Home size={48} className="text-white" />
              </div>
            </motion.div>
            <h1 className="text-4xl font-bold text-white mb-4">SAMS</h1>
            <p className="text-white/80 text-lg leading-relaxed">
              The ultimate Student Accommodation Management System. Streamline your hostel operations with ease and precision.
            </p>
            <div className="mt-12 flex gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/${i+10}/40/40`} 
                    className="w-10 h-10 rounded-full border-2 border-white/20" 
                    referrerPolicy="no-referrer"
                    alt="user"
                  />
                ))}
              </div>
              <p className="text-white/60 text-sm flex items-center">Joined by 10k+ students</p>
            </div>
          </div>

          {/* Right Side: Login Form */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome Back</h2>
              <p className="text-slate-500 dark:text-slate-400 mt-2">Please enter your credentials to access the dashboard.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                  <input 
                    type="email" 
                    required
                    placeholder="admin@sams.com"
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-primary outline-none transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">Remember me</span>
                </label>
                <a href="#" className="text-sm font-medium text-primary hover:underline">Forgot password?</a>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 ripple"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Sign In <ChevronRight size={20} /></>
                )}
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-slate-500 dark:text-slate-400 text-sm">
                Don't have an account? <a href="#" className="text-primary font-bold hover:underline">Contact Admin</a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex transition-colors duration-500">
      {/* Sidebar */}
      <motion.aside 
        animate={{ width: sidebarCollapsed ? 80 : 280 }}
        className="fixed left-0 top-0 h-screen glass border-r border-slate-200 dark:border-slate-800 z-50 hidden lg:flex flex-col p-4"
      >
        <div className="flex items-center gap-3 px-2 mb-10 overflow-hidden">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shrink-0">
            <Home className="text-white" size={24} />
          </div>
          {!sidebarCollapsed && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-2xl font-black text-primary dark:text-white"
            >
              SAMS
            </motion.span>
          )}
        </div>

        <nav className="flex-1 space-y-2">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Dashboard" 
            active={activeTab === 'Dashboard'} 
            onClick={() => setActiveTab('Dashboard')}
            collapsed={sidebarCollapsed}
          />
          <SidebarItem 
            icon={Home} 
            label="Rooms" 
            active={activeTab === 'Rooms'} 
            onClick={() => setActiveTab('Rooms')}
            collapsed={sidebarCollapsed}
          />
          <SidebarItem 
            icon={CreditCard} 
            label="Payments" 
            active={activeTab === 'Payments'} 
            onClick={() => setActiveTab('Payments')}
            collapsed={sidebarCollapsed}
          />
          <SidebarItem 
            icon={MessageSquare} 
            label="Complaints" 
            active={activeTab === 'Complaints'} 
            onClick={() => setActiveTab('Complaints')}
            collapsed={sidebarCollapsed}
          />
          <SidebarItem 
            icon={Bell} 
            label="Notifications" 
            active={activeTab === 'Notifications'} 
            onClick={() => setActiveTab('Notifications')}
            collapsed={sidebarCollapsed}
          />
          <SidebarItem 
            icon={User} 
            label="Profile" 
            active={activeTab === 'Profile'} 
            onClick={() => setActiveTab('Profile')}
            collapsed={sidebarCollapsed}
          />
        </nav>

        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <SidebarItem 
            icon={Settings} 
            label="Settings" 
            active={activeTab === 'Settings'} 
            onClick={() => setActiveTab('Settings')}
            collapsed={sidebarCollapsed}
          />
          <SidebarItem 
            icon={LogOut} 
            label="Logout" 
            onClick={() => setIsLoggedIn(false)}
            collapsed={sidebarCollapsed}
          />
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className={cn(
        "flex-1 transition-all duration-300",
        sidebarCollapsed ? "lg:ml-20" : "lg:ml-[280px]"
      )}>
        {/* Navbar */}
        <header className="sticky top-0 z-40 glass border-b border-slate-200 dark:border-slate-800 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
            >
              <Menu size={24} className="text-slate-600 dark:text-slate-400" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <span>Pages</span>
              <ChevronRight size={14} />
              <span className="font-medium text-slate-900 dark:text-white">{activeTab}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Search anything..."
                className="pl-10 pr-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary w-64 transition-all"
              />
            </div>

            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all text-slate-600 dark:text-slate-400"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all text-slate-600 dark:text-slate-400 relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full border-2 border-white dark:border-slate-900" />
            </button>

            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900 dark:text-white">Admin User</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Super Admin</p>
              </div>
              <img 
                src="https://picsum.photos/seed/admin/40/40" 
                className="w-10 h-10 rounded-xl border-2 border-primary/20" 
                referrerPolicy="no-referrer"
                alt="profile"
              />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 space-y-8 max-w-7xl mx-auto">
          {activeTab === 'Dashboard' && (
            <>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome, Alex Johnson!</h1>
                  <p className="text-slate-500 dark:text-slate-400 mt-1">Here's a summary of your accommodation status.</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => setActiveTab('Payments')} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary text-white shadow-lg shadow-primary/30 hover:scale-105 transition-all text-sm font-bold">
                    <CreditCard size={18} /> Pay Fees
                  </button>
                  <button onClick={() => setActiveTab('Complaints')} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white shadow-lg shadow-accent/30 hover:scale-105 transition-all text-sm font-bold">
                    <MessageSquare size={18} /> Raise Complaint
                  </button>
                </div>
              </motion.div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Room Number" value="101A" change="Active" icon={Home} trend="up" />
                <StatCard title="Payment Due" value="$1,200" change="Due in 5 days" icon={CreditCard} trend="down" />
                <StatCard title="Pending Complaints" value="1" change="In Progress" icon={MessageSquare} trend="up" />
                <StatCard title="Notifications" value="2" change="Unread" icon={Bell} trend="up" />
              </div>

              {/* Quick Actions & Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="lg:col-span-2 glass p-6 rounded-2xl"
                >
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Payment Trend</h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={REVENUE_DATA}>
                        <defs>
                          <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#1E3A8A" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#1E3A8A" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                        <Tooltip contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                        <Area type="monotone" dataKey="revenue" stroke="#1E3A8A" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="glass p-6 rounded-2xl"
                >
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Recent Notifications</h3>
                  <div className="space-y-4">
                    {NOTIFICATIONS.slice(0, 3).map((note) => (
                      <div key={note.id} className="flex gap-4 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
                        <div className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                          note.type === 'Payment' ? "bg-primary/10 text-primary" : "bg-accent/10 text-accent"
                        )}>
                          {note.type === 'Payment' ? <CreditCard size={20} /> : <MessageSquare size={20} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-slate-900 dark:text-white truncate">{note.title}</p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">{note.message}</p>
                          <p className="text-[10px] text-slate-400 mt-1">{note.date}</p>
                        </div>
                        {note.unread && <div className="w-2 h-2 bg-primary rounded-full self-center" />}
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setActiveTab('Notifications')} className="w-full mt-6 py-2 text-sm font-bold text-primary hover:underline">View All Notifications</button>
                </motion.div>
              </div>
            </>
          )}

          {activeTab === 'Rooms' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Room Details</h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass p-8 rounded-2xl space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-slate-500">Room Number</p>
                      <h3 className="text-4xl font-black text-primary dark:text-white">{ROOM_DETAILS.number}</h3>
                    </div>
                    <span className="px-4 py-1 bg-accent/10 text-accent rounded-full text-sm font-bold">Occupied</span>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase">Type</p>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{ROOM_DETAILS.type}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase">Floor</p>
                      <p className="text-lg font-bold text-slate-900 dark:text-white">{ROOM_DETAILS.floor}</p>
                    </div>
                  </div>
                  <button className="w-full py-3 border-2 border-primary text-primary dark:border-white dark:text-white rounded-xl font-bold hover:bg-primary hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all">
                    Request Room Transfer
                  </button>
                </div>

                <div className="glass p-8 rounded-2xl">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Roommates</h3>
                  <div className="space-y-4">
                    {ROOM_DETAILS.roommates.map((mate, i) => (
                      <div key={mate.name} className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50">
                        <div className="flex items-center gap-4">
                          <img src={`https://picsum.photos/seed/${mate.name}/40/40`} className="w-10 h-10 rounded-full" referrerPolicy="no-referrer" alt="mate" />
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white">{mate.name}</p>
                            <p className="text-xs text-slate-500">{mate.bed}</p>
                          </div>
                        </div>
                        <button className="p-2 text-primary hover:bg-primary/10 rounded-lg transition-colors">
                          <MessageSquare size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Payments' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Payments</h2>
                <button className="px-6 py-2 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-all">
                  Pay Now
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass p-6 rounded-2xl">
                  <p className="text-sm font-medium text-slate-500">Total Paid</p>
                  <h3 className="text-2xl font-bold text-accent">$2,400</h3>
                </div>
                <div className="glass p-6 rounded-2xl">
                  <p className="text-sm font-medium text-slate-500">Pending Due</p>
                  <h3 className="text-2xl font-bold text-warning">$1,200</h3>
                </div>
                <div className="glass p-6 rounded-2xl">
                  <p className="text-sm font-medium text-slate-500">Last Payment</p>
                  <h3 className="text-2xl font-bold text-primary dark:text-white">Feb 01, 2024</h3>
                </div>
              </div>
              <div className="glass rounded-2xl overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                  <h3 className="font-bold text-slate-900 dark:text-white">Payment History</h3>
                </div>
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50 dark:bg-slate-900/50">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Invoice ID</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Amount</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Status</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase">Date</th>
                      <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {INVOICES.map((inv) => (
                      <tr key={inv.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors">
                        <td className="px-6 py-4 font-bold text-slate-900 dark:text-white">{inv.id}</td>
                        <td className="px-6 py-4 text-sm font-medium">${inv.amount}</td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold",
                            inv.status === 'Paid' ? "bg-accent/10 text-accent" : "bg-warning/10 text-warning"
                          )}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-500">{inv.date}</td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 text-slate-400 hover:text-primary transition-colors">
                            <Download size={18} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'Complaints' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Complaints</h2>
                <button className="px-6 py-2 bg-accent text-white rounded-xl font-bold shadow-lg shadow-accent/30 hover:scale-105 transition-all">
                  New Complaint
                </button>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {COMPLAINTS.map((tkt) => (
                  <div key={tkt.id} className="glass p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800 text-primary">
                        <MessageSquare size={24} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-bold text-slate-900 dark:text-white">{tkt.category}</h3>
                          <span className="text-xs text-slate-400">#{tkt.id}</span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{tkt.description}</p>
                        <div className="flex items-center gap-4 mt-3">
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Assigned: <span className="text-slate-600 dark:text-slate-300">{tkt.staff}</span></p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase">Date: <span className="text-slate-600 dark:text-slate-300">{tkt.date}</span></p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={cn(
                        "px-4 py-1 rounded-full text-xs font-bold",
                        tkt.status === 'Resolved' ? "bg-accent/10 text-accent" : 
                        tkt.status === 'In Progress' ? "bg-warning/10 text-warning" : "bg-primary/10 text-primary"
                      )}>
                        {tkt.status}
                      </span>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
                        <ChevronRight size={20} className="text-slate-400" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Notifications' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Notifications</h2>
              <div className="glass rounded-2xl overflow-hidden">
                <div className="divide-y divide-slate-200 dark:divide-slate-800">
                  {NOTIFICATIONS.map((note) => (
                    <div key={note.id} className={cn(
                      "p-6 flex gap-6 transition-colors",
                      note.unread ? "bg-primary/5" : "hover:bg-slate-50 dark:hover:bg-slate-900/50"
                    )}>
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                        note.type === 'Payment' ? "bg-primary/10 text-primary" : 
                        note.type === 'Complaint' ? "bg-accent/10 text-accent" : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                      )}>
                        {note.type === 'Payment' ? <CreditCard size={24} /> : 
                         note.type === 'Complaint' ? <MessageSquare size={24} /> : <Bell size={24} />}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-slate-900 dark:text-white">{note.title}</h4>
                          <span className="text-xs text-slate-400">{note.date}</span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{note.message}</p>
                        {note.unread && (
                          <button className="mt-3 text-xs font-bold text-primary hover:underline">Mark as read</button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Profile' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">My Profile</h2>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                  <div className="glass p-8 rounded-2xl text-center">
                    <div className="relative inline-block mb-6">
                      <img src="https://picsum.photos/seed/alex/120/120" className="w-32 h-32 rounded-3xl border-4 border-primary/20 mx-auto" referrerPolicy="no-referrer" alt="profile" />
                      <button className="absolute -bottom-2 -right-2 p-2 bg-primary text-white rounded-xl shadow-lg">
                        <Settings size={16} />
                      </button>
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">Alex Johnson</h3>
                    <p className="text-sm text-slate-500">Student ID: S001</p>
                    <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 flex justify-center gap-4">
                      <div className="text-center">
                        <p className="text-lg font-bold text-primary dark:text-white">101A</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Room</p>
                      </div>
                      <div className="w-px h-8 bg-slate-200 dark:bg-slate-800" />
                      <div className="text-center">
                        <p className="text-lg font-bold text-primary dark:text-white">1st</p>
                        <p className="text-[10px] font-bold text-slate-400 uppercase">Floor</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                  <div className="glass p-8 rounded-2xl">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Personal Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase">Email Address</label>
                        <input type="email" defaultValue="alex@example.com" className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase">Phone Number</label>
                        <input type="text" defaultValue="+1 234 567 890" className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase">Guardian Name</label>
                        <input type="text" defaultValue="John Johnson" className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase">Emergency Contact</label>
                        <input type="text" defaultValue="+1 987 654 321" className="w-full px-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border-none outline-none focus:ring-2 focus:ring-primary" />
                      </div>
                    </div>
                    <button className="mt-8 px-8 py-3 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/30 hover:scale-105 transition-all">
                      Save Changes
                    </button>
                  </div>

                  <div className="glass p-8 rounded-2xl">
                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Security</h4>
                    <div className="space-y-4">
                      <button className="flex items-center justify-between w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                        <div className="flex items-center gap-4">
                          <Lock size={20} className="text-primary" />
                          <span className="font-bold text-slate-900 dark:text-white">Change Password</span>
                        </div>
                        <ChevronRight size={20} className="text-slate-400" />
                      </button>
                      <button className="flex items-center justify-between w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
                        <div className="flex items-center gap-4">
                          <Users size={20} className="text-primary" />
                          <span className="font-bold text-slate-900 dark:text-white">Two-Factor Authentication</span>
                        </div>
                        <div className="w-10 h-5 bg-accent rounded-full relative">
                          <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}

const Plus = ({ size, className }: any) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <line x1="12" y1="5" x2="12" y2="19"></line>
    <line x1="5" y1="12" x2="19" y2="12"></line>
  </svg>
);
