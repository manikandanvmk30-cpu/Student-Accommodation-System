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
  { name: 'Mar', revenue: 5000 },
  { name: 'Apr', revenue: 4500 },
  { name: 'May', revenue: 6000 },
  { name: 'Jun', revenue: 5500 },
  { name: 'Jul', revenue: 7000 },
];

const OCCUPANCY_DATA = [
  { name: 'Occupied', value: 420 },
  { name: 'Available', value: 80 },
  { name: 'Maintenance', value: 30 },
];

const COLORS = ['#7C3AED', '#2563EB', '#111827'];

const STUDENTS = [
  { 
    id: 'S001', 
    name: 'Alex Johnson', 
    room: '101A', 
    status: 'Paid', 
    date: '2024-03-01', 
    email: 'alex@example.com', 
    phone: '+1 234 567 890', 
    course: 'Computer Science',
    year: '3rd Year',
    guardian: 'John Johnson', 
    emergency: '+1 987 654 321',
    interests: ['Coding', 'Gaming', 'Music', 'Chess'],
    completion: 85
  },
];

const CONVERSATIONS = [
  { id: 1, name: 'Sarah Miller', lastMessage: 'Hey, did you check the room?', time: '10:30 AM', unread: 2, online: true, avatar: 'https://picsum.photos/seed/sarah/40/40' },
  { id: 2, name: 'Michael Chen', lastMessage: 'The wifi is finally fixed!', time: 'Yesterday', unread: 0, online: false, avatar: 'https://picsum.photos/seed/michael/40/40' },
  { id: 3, name: 'Emma Wilson', lastMessage: 'Are we meeting for dinner?', time: 'Monday', unread: 0, online: true, avatar: 'https://picsum.photos/seed/emma/40/40' },
];

const MESSAGES = [
  { id: 1, sender: 'Sarah Miller', text: 'Hey Alex! How is the new room?', time: '10:25 AM', isMe: false },
  { id: 2, sender: 'Me', text: 'It is great! Much more spacious than the last one.', time: '10:26 AM', isMe: true },
  { id: 3, sender: 'Sarah Miller', text: 'Awesome. Did you check the balcony view?', time: '10:28 AM', isMe: false },
  { id: 4, sender: 'Me', text: 'Not yet, just finished unpacking. Will check now!', time: '10:30 AM', isMe: true },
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
    className="glass-dark p-6 rounded-2xl flex flex-col gap-4 neon-border"
  >
    <div className="flex justify-between items-start">
      <div className="p-3 rounded-xl bg-primary-purple/10 text-primary-purple">
        <Icon size={24} />
      </div>
      <div className={cn(
        "flex items-center gap-1 text-sm font-medium",
        trend === 'up' ? "text-emerald-500" : "text-rose-500"
      )}>
        {trend === 'up' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
        {change}%
      </div>
    </div>
    <div>
      <p className="text-soft-gray/60 text-sm font-medium">{title}</p>
      <h3 className="text-3xl font-bold text-white mt-1">{value}</h3>
    </div>
  </motion.div>
);

const SidebarItem = ({ icon: Icon, label, active, onClick, collapsed }: any) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 w-full group relative overflow-hidden",
      active 
        ? "premium-gradient text-white shadow-lg shadow-primary-purple/30" 
        : "text-soft-gray/60 hover:bg-white/5 hover:text-white"
    )}
  >
    <Icon size={20} className={cn("shrink-0", active ? "text-white" : "group-hover:text-primary-purple")} />
    {!collapsed && <span className="font-medium whitespace-nowrap">{label}</span>}
    {active && (
      <motion.div 
        layoutId="active-pill"
        className="absolute left-0 w-1 h-6 bg-white rounded-r-full"
      />
    )}
  </button>
);

const ChatbotButton = () => (
  <motion.button
    whileHover={{ scale: 1.1 }}
    whileTap={{ scale: 0.9 }}
    className="fixed bottom-8 right-8 w-14 h-14 premium-gradient rounded-full flex items-center justify-center shadow-2xl shadow-primary-purple/40 z-50"
  >
    <MessageSquare className="text-white" size={28} />
  </motion.button>
);

// --- Main Application ---

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [loading, setLoading] = useState(false);
  
  // Notification Settings
  const [notifSettings, setNotifSettings] = useState({
    receive: true,
    messages: true,
    sound: true,
    email: true,
    sms: false
  });

  // Chat State
  const [activeChat, setActiveChat] = useState(CONVERSATIONS[0]);
  const [chatMessage, setChatMessage] = useState('');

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
      <div className="min-h-screen animated-bg flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background Particles */}
        {[...Array(20)].map((_, i) => (
          <div 
            key={i} 
            className="particle" 
            style={{ 
              width: Math.random() * 5 + 'px', 
              height: Math.random() * 5 + 'px', 
              left: Math.random() * 100 + 'vw', 
              top: Math.random() * 100 + 'vh',
              animationDelay: Math.random() * 10 + 's'
            }} 
          />
        ))}

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-5xl grid md:grid-cols-2 glass-dark rounded-2xl overflow-hidden neon-border"
        >
          {/* Left Side: Illustration */}
          <div className="hidden md:flex flex-col justify-center p-12 bg-primary-purple/10 backdrop-blur-sm border-r border-white/5">
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1, repeat: Infinity, repeatType: 'reverse' }}
              className="mb-8"
            >
              <div className="w-24 h-24 premium-gradient rounded-3xl flex items-center justify-center shadow-2xl shadow-primary-purple/40">
                <Home size={48} className="text-white" />
              </div>
            </motion.div>
            <h1 className="text-4xl font-bold text-white mb-4">SAMS <span className="text-primary-purple">Premium</span></h1>
            <p className="text-soft-gray/80 text-lg leading-relaxed">
              Experience the next generation of Student Accommodation Management. Elegant, fast, and secure.
            </p>
            <div className="mt-12 flex gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map(i => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/${i+20}/40/40`} 
                    className="w-10 h-10 rounded-full border-2 border-white/10" 
                    referrerPolicy="no-referrer"
                    alt="user"
                  />
                ))}
              </div>
              <p className="text-soft-gray/60 text-sm flex items-center">Trusted by elite institutions</p>
            </div>
          </div>

          {/* Right Side: Login Form */}
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white">Welcome Back</h2>
              <p className="text-soft-gray/60 mt-2">Enter your credentials to access your premium workspace.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-soft-gray/80">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-gray/40 group-focus-within:text-primary-purple transition-colors" size={20} />
                  <input 
                    type="email" 
                    required
                    placeholder="student@sams.com"
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/5 bg-white/5 focus:ring-2 focus:ring-primary-purple outline-none transition-all text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-soft-gray/80">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-gray/40 group-focus-within:text-primary-purple transition-colors" size={20} />
                  <input 
                    type="password" 
                    required
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-white/5 bg-white/5 focus:ring-2 focus:ring-primary-purple outline-none transition-all text-white"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 text-primary-purple focus:ring-primary-purple" />
                  <span className="text-sm text-soft-gray/60">Stay logged in</span>
                </label>
                <a href="#" className="text-sm font-medium text-primary-purple hover:underline">Forgot access?</a>
              </div>

              <button 
                type="submit"
                disabled={loading}
                className="w-full py-3 premium-gradient text-white rounded-xl font-bold shadow-lg shadow-primary-purple/30 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 ripple"
              >
                {loading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>Enter Dashboard <ChevronRight size={20} /></>
                )}
              </button>
            </form>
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
        className="fixed left-0 top-0 h-screen glass-dark border-r border-white/5 z-50 hidden lg:flex flex-col p-4"
      >
        <div className="flex items-center gap-3 px-2 mb-10 overflow-hidden">
          <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center shrink-0">
            <Home className="text-white" size={24} />
          </div>
          {!sidebarCollapsed && (
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-2xl font-black premium-gradient-text"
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
            icon={MessageSquare} 
            label="Chat" 
            active={activeTab === 'Chat'} 
            onClick={() => setActiveTab('Chat')}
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

        <div className="pt-4 border-t border-white/5 space-y-2">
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
        <header className="sticky top-0 z-40 glass-dark border-b border-white/5 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors"
            >
              <Menu size={24} className="text-soft-gray/60" />
            </button>
            <div className="hidden sm:flex items-center gap-2 text-sm text-soft-gray/40">
              <span>Pages</span>
              <ChevronRight size={14} />
              <span className="font-medium text-white">{activeTab}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-soft-gray/40" size={18} />
              <input 
                type="text" 
                placeholder="Search premium features..."
                className="pl-10 pr-4 py-2 rounded-xl bg-white/5 border-none outline-none focus:ring-2 focus:ring-primary-purple w-64 transition-all text-white"
              />
            </div>

            <button 
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 hover:bg-white/5 rounded-xl transition-all text-soft-gray/60"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button 
              onClick={() => setActiveTab('Notifications')}
              className="p-2 hover:bg-white/5 rounded-xl transition-all text-soft-gray/60 relative"
            >
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-dark-bg" />
            </button>

            <div className="flex items-center gap-3 pl-4 border-l border-white/5">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-white">Alex Johnson</p>
                <p className="text-xs text-soft-gray/40">Premium Member</p>
              </div>
              <img 
                src="https://picsum.photos/seed/alex/40/40" 
                className="w-10 h-10 rounded-xl border-2 border-primary-purple/20" 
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
                  <h1 className="text-3xl font-bold text-white">Welcome, <span className="premium-gradient-text">Alex Johnson</span></h1>
                  <p className="text-soft-gray/40 mt-1">Your premium accommodation dashboard is ready.</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => setActiveTab('Payments')} className="flex items-center gap-2 px-4 py-2 rounded-xl premium-gradient text-white shadow-lg shadow-primary-purple/30 hover:scale-105 transition-all text-sm font-bold">
                    <CreditCard size={18} /> Pay Fees
                  </button>
                  <button onClick={() => setActiveTab('Complaints')} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 text-white border border-white/10 hover:bg-white/10 transition-all text-sm font-bold">
                    <MessageSquare size={18} /> Support
                  </button>
                </div>
              </motion.div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Room Number" value="101A" change="100" icon={Home} trend="up" />
                <StatCard title="Payment Due" value="$1,200" change="5" icon={CreditCard} trend="down" />
                <StatCard title="Unread Messages" value="2" change="12" icon={MessageSquare} trend="up" />
                <StatCard title="System Status" value="Optimal" change="99" icon={Bell} trend="up" />
              </div>

              {/* Quick Actions & Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="lg:col-span-2 glass-dark p-6 rounded-2xl neon-border"
                >
                  <h3 className="text-lg font-bold text-white mb-6">Revenue Analytics</h3>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={REVENUE_DATA}>
                        <defs>
                          <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#7C3AED" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff10" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#E5E7EB60', fontSize: 12}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fill: '#E5E7EB60', fontSize: 12}} />
                        <Tooltip contentStyle={{ backgroundColor: '#111827', borderRadius: '12px', border: '1px solid #ffffff10', color: '#fff' }} />
                        <Area type="monotone" dataKey="revenue" stroke="#7C3AED" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                  className="glass-dark p-6 rounded-2xl neon-border"
                >
                  <h3 className="text-lg font-bold text-white mb-6">Quick Notifications</h3>
                  <div className="space-y-4">
                    {NOTIFICATIONS.slice(0, 3).map((note) => (
                      <div key={note.id} className="flex gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className={cn(
                          "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
                          note.type === 'Payment' ? "bg-primary-purple/10 text-primary-purple" : "bg-secondary-blue/10 text-secondary-blue"
                        )}>
                          {note.type === 'Payment' ? <CreditCard size={20} /> : <MessageSquare size={20} />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-white group-hover:text-primary-purple transition-colors truncate">{note.title}</p>
                          <p className="text-xs text-soft-gray/40 truncate">{note.message}</p>
                        </div>
                        {note.unread && <div className="w-2 h-2 bg-primary-purple rounded-full self-center" />}
                      </div>
                    ))}
                  </div>
                  <button onClick={() => setActiveTab('Notifications')} className="w-full mt-6 py-2 text-sm font-bold text-primary-purple hover:underline">View All Notifications</button>
                </motion.div>
              </div>
            </>
          )}

          {activeTab === 'Rooms' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <h2 className="text-3xl font-bold text-white">Room <span className="premium-gradient-text">Management</span></h2>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="glass-dark p-8 rounded-2xl space-y-6 neon-border">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-soft-gray/40">Room Number</p>
                      <h3 className="text-4xl font-black premium-gradient-text">{ROOM_DETAILS.number}</h3>
                    </div>
                    <span className="px-4 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-sm font-bold">Occupied</span>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs font-bold text-soft-gray/40 uppercase">Type</p>
                      <p className="text-lg font-bold text-white">{ROOM_DETAILS.type}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-soft-gray/40 uppercase">Floor</p>
                      <p className="text-lg font-bold text-white">{ROOM_DETAILS.floor}</p>
                    </div>
                  </div>
                  <button className="w-full py-3 border-2 border-primary-purple text-primary-purple rounded-xl font-bold hover:bg-primary-purple hover:text-white transition-all">
                    Request Room Transfer
                  </button>
                </div>

                <div className="glass-dark p-8 rounded-2xl neon-border">
                  <h3 className="text-xl font-bold text-white mb-6">Roommates</h3>
                  <div className="space-y-4">
                    {ROOM_DETAILS.roommates.map((mate, i) => (
                      <div key={mate.name} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
                        <div className="flex items-center gap-4">
                          <img src={`https://picsum.photos/seed/${mate.name}/40/40`} className="w-10 h-10 rounded-full border border-white/10" referrerPolicy="no-referrer" alt="mate" />
                          <div>
                            <p className="font-bold text-white">{mate.name}</p>
                            <p className="text-xs text-soft-gray/40">{mate.bed}</p>
                          </div>
                        </div>
                        <button className="p-2 text-primary-purple hover:bg-primary-purple/10 rounded-lg transition-colors">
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
                <h2 className="text-3xl font-bold text-white">Financial <span className="premium-gradient-text">Center</span></h2>
                <button className="px-6 py-2 premium-gradient text-white rounded-xl font-bold shadow-lg shadow-primary-purple/30 hover:scale-105 transition-all">
                  Pay Now
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-dark p-6 rounded-2xl neon-border">
                  <p className="text-sm font-medium text-soft-gray/40">Total Paid</p>
                  <h3 className="text-2xl font-bold text-emerald-500">$2,400</h3>
                </div>
                <div className="glass-dark p-6 rounded-2xl neon-border">
                  <p className="text-sm font-medium text-soft-gray/40">Pending Due</p>
                  <h3 className="text-2xl font-bold text-rose-500">$1,200</h3>
                </div>
                <div className="glass-dark p-6 rounded-2xl neon-border">
                  <p className="text-sm font-medium text-soft-gray/40">Last Payment</p>
                  <h3 className="text-2xl font-bold text-white">Feb 01, 2024</h3>
                </div>
              </div>
              <div className="glass-dark rounded-2xl overflow-hidden neon-border">
                <div className="p-6 border-b border-white/5">
                  <h3 className="font-bold text-white">Payment History</h3>
                </div>
                <table className="w-full text-left">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-6 py-4 text-xs font-bold text-soft-gray/40 uppercase">Invoice ID</th>
                      <th className="px-6 py-4 text-xs font-bold text-soft-gray/40 uppercase">Amount</th>
                      <th className="px-6 py-4 text-xs font-bold text-soft-gray/40 uppercase">Status</th>
                      <th className="px-6 py-4 text-xs font-bold text-soft-gray/40 uppercase">Date</th>
                      <th className="px-6 py-4 text-xs font-bold text-soft-gray/40 uppercase text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {INVOICES.map((inv) => (
                      <tr key={inv.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 font-bold text-white">{inv.id}</td>
                        <td className="px-6 py-4 text-sm font-medium text-soft-gray/80">${inv.amount}</td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold",
                            inv.status === 'Paid' ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                          )}>
                            {inv.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-soft-gray/40">{inv.date}</td>
                        <td className="px-6 py-4 text-right">
                          <button className="p-2 text-soft-gray/40 hover:text-primary-purple transition-colors">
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
                <h2 className="text-3xl font-bold text-white">Support <span className="premium-gradient-text">Tickets</span></h2>
                <button className="px-6 py-2 premium-gradient text-white rounded-xl font-bold shadow-lg shadow-primary-purple/30 hover:scale-105 transition-all">
                  New Ticket
                </button>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {COMPLAINTS.map((tkt) => (
                  <div key={tkt.id} className="glass-dark p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6 neon-border">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-white/5 text-primary-purple">
                        <MessageSquare size={24} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-bold text-white">{tkt.category}</h3>
                          <span className="text-xs text-soft-gray/30">#{tkt.id}</span>
                        </div>
                        <p className="text-sm text-soft-gray/60">{tkt.description}</p>
                        <div className="flex items-center gap-4 mt-3">
                          <p className="text-[10px] font-bold text-soft-gray/30 uppercase">Assigned: <span className="text-soft-gray/60">{tkt.staff}</span></p>
                          <p className="text-[10px] font-bold text-soft-gray/30 uppercase">Date: <span className="text-soft-gray/60">{tkt.date}</span></p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={cn(
                        "px-4 py-1 rounded-full text-xs font-bold",
                        tkt.status === 'Resolved' ? "bg-emerald-500/10 text-emerald-500" : 
                        tkt.status === 'In Progress' ? "bg-rose-500/10 text-rose-500" : "bg-primary-purple/10 text-primary-purple"
                      )}>
                        {tkt.status}
                      </span>
                      <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                        <ChevronRight size={20} className="text-soft-gray/40" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'Chat' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="h-[calc(100vh-160px)] flex gap-6">
              {/* Chat Sidebar */}
              <div className="w-80 glass-dark rounded-2xl neon-border flex flex-col overflow-hidden">
                <div className="p-6 border-b border-white/5">
                  <h3 className="text-xl font-bold text-white mb-4">Messages</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-soft-gray/40" size={16} />
                    <input 
                      type="text" 
                      placeholder="Search chats..."
                      className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border-none outline-none focus:ring-2 focus:ring-primary-purple text-sm text-white"
                    />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                  {CONVERSATIONS.map((conv) => (
                    <button 
                      key={conv.id}
                      onClick={() => setActiveChat(conv)}
                      className={cn(
                        "w-full p-4 rounded-xl flex gap-4 transition-all group",
                        activeChat.id === conv.id ? "bg-primary-purple/10 border border-primary-purple/20" : "hover:bg-white/5"
                      )}
                    >
                      <div className="relative shrink-0">
                        <img src={conv.avatar} className="w-12 h-12 rounded-full border-2 border-white/5" referrerPolicy="no-referrer" alt="avatar" />
                        {conv.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-dark-bg" />}
                      </div>
                      <div className="flex-1 min-w-0 text-left">
                        <div className="flex justify-between items-start mb-1">
                          <p className="font-bold text-white truncate">{conv.name}</p>
                          <span className="text-[10px] text-soft-gray/30">{conv.time}</span>
                        </div>
                        <p className="text-xs text-soft-gray/40 truncate">{conv.lastMessage}</p>
                      </div>
                      {conv.unread > 0 && (
                        <div className="w-5 h-5 premium-gradient rounded-full flex items-center justify-center text-[10px] font-bold text-white">
                          {conv.unread}
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Main Area */}
              <div className="flex-1 glass-dark rounded-2xl neon-border flex flex-col overflow-hidden">
                {/* Header */}
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <img src={activeChat.avatar} className="w-12 h-12 rounded-full border-2 border-white/5" referrerPolicy="no-referrer" alt="avatar" />
                      {activeChat.online && <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full border-2 border-dark-bg" />}
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{activeChat.name}</h4>
                      <p className="text-xs text-emerald-500">{activeChat.online ? 'Online' : 'Offline'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-soft-gray/60"><Eye size={20} /></button>
                    <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-soft-gray/60"><MoreVertical size={20} /></button>
                  </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 overflow-y-auto p-6 space-y-6">
                  {MESSAGES.map((msg) => (
                    <motion.div 
                      key={msg.id}
                      initial={{ opacity: 0, x: msg.isMe ? 20 : -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={cn(
                        "flex flex-col max-w-[70%]",
                        msg.isMe ? "ml-auto items-end" : "items-start"
                      )}
                    >
                      <div className={cn(
                        "p-4 rounded-2xl text-sm leading-relaxed",
                        msg.isMe ? "premium-gradient text-white rounded-tr-none" : "bg-white/5 text-soft-gray/80 rounded-tl-none border border-white/5"
                      )}>
                        {msg.text}
                      </div>
                      <span className="text-[10px] text-soft-gray/30 mt-2">{msg.time}</span>
                    </motion.div>
                  ))}
                  <div className="flex items-center gap-2 text-soft-gray/30 italic text-xs">
                    <div className="flex gap-1">
                      <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 bg-soft-gray/30 rounded-full" />
                      <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 bg-soft-gray/30 rounded-full" />
                      <motion.div animate={{ opacity: [0, 1, 0] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 bg-soft-gray/30 rounded-full" />
                    </div>
                    {activeChat.name} is typing...
                  </div>
                </div>

                {/* Input Area */}
                <div className="p-6 border-t border-white/5 bg-white/5">
                  <div className="flex items-center gap-4">
                    <button className="p-2 text-soft-gray/40 hover:text-primary-purple transition-colors"><Settings size={20} /></button>
                    <div className="flex-1 relative">
                      <input 
                        type="text" 
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="w-full pl-4 pr-12 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all"
                      />
                      <button className="absolute right-3 top-1/2 -translate-y-1/2 text-soft-gray/40 hover:text-primary-purple transition-colors">
                        <TrendingUp size={20} />
                      </button>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 premium-gradient text-white rounded-xl shadow-lg shadow-primary-purple/30"
                    >
                      <ChevronRight size={24} />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          {activeTab === 'Notifications' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white">Smart <span className="premium-gradient-text">Notifications</span></h2>
                <div className="flex items-center gap-3">
                  <button className="px-4 py-2 text-xs font-bold text-soft-gray/40 hover:text-white transition-colors">Mark all as read</button>
                  <button className="px-4 py-2 text-xs font-bold text-rose-500 hover:text-rose-400 transition-colors">Clear all</button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  {NOTIFICATIONS.map((note) => (
                    <motion.div 
                      key={note.id} 
                      whileHover={{ x: 5 }}
                      className={cn(
                        "glass-dark p-6 rounded-2xl flex gap-6 transition-all border border-white/5",
                        note.unread ? "neon-border bg-primary-purple/5" : "hover:bg-white/5"
                      )}
                    >
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center shrink-0",
                        note.type === 'Payment' ? "bg-primary-purple/10 text-primary-purple" : 
                        note.type === 'Complaint' ? "bg-secondary-blue/10 text-secondary-blue" : "bg-white/5 text-soft-gray/40"
                      )}>
                        {note.type === 'Payment' ? <CreditCard size={24} /> : 
                         note.type === 'Complaint' ? <MessageSquare size={24} /> : <Bell size={24} />}
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-white">{note.title}</h4>
                          <span className="text-[10px] font-bold text-soft-gray/30 uppercase">{note.date}</span>
                        </div>
                        <p className="text-sm text-soft-gray/60 leading-relaxed">{note.message}</p>
                        <div className="mt-4 flex items-center gap-4">
                          {note.unread && (
                            <button className="text-xs font-bold text-primary-purple hover:underline">Mark as read</button>
                          )}
                          <button className="text-xs font-bold text-soft-gray/30 hover:text-rose-500 transition-colors">Delete</button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="lg:col-span-1 space-y-6">
                  <div className="glass-dark p-6 rounded-2xl neon-border">
                    <h3 className="text-lg font-bold text-white mb-6">Notification Settings</h3>
                    <div className="space-y-6">
                      {[
                        { key: 'receive', label: 'Push Notifications', desc: 'Receive alerts on your device.' },
                        { key: 'messages', label: 'Message Alerts', desc: 'Notify when you get a chat.' },
                        { key: 'sound', label: 'Sound Effects', desc: 'Play sounds for new alerts.' },
                        { key: 'email', label: 'Email Digest', desc: 'Weekly summary of activities.' },
                      ].map((setting) => (
                        <div key={setting.key} className="flex items-center justify-between">
                          <div>
                            <p className="text-sm font-bold text-white">{setting.label}</p>
                            <p className="text-[10px] text-soft-gray/40">{setting.desc}</p>
                          </div>
                          <button 
                            onClick={() => setNotifSettings({...notifSettings, [setting.key]: !notifSettings[setting.key as keyof typeof notifSettings]})}
                            className={cn(
                              "w-10 h-5 rounded-full transition-all relative",
                              notifSettings[setting.key as keyof typeof notifSettings] ? "premium-gradient" : "bg-white/10"
                            )}
                          >
                            <motion.div 
                              animate={{ x: notifSettings[setting.key as keyof typeof notifSettings] ? 20 : 4 }}
                              className="absolute top-1 w-3 h-3 bg-white rounded-full" 
                            />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-dark p-6 rounded-2xl neon-border bg-gradient-to-br from-primary-purple/5 to-transparent">
                    <h3 className="text-sm font-bold text-white mb-2">Need Help?</h3>
                    <p className="text-xs text-soft-gray/40 mb-4">If you are not receiving notifications, please check your system settings.</p>
                    <button className="w-full py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold text-white hover:bg-white/10 transition-all">
                      Contact Support
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Profile' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white">Advanced <span className="premium-gradient-text">Profile</span></h2>
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs text-soft-gray/40 uppercase font-bold">Profile Completion</p>
                    <p className="text-sm font-bold text-primary-purple">85%</p>
                  </div>
                  <div className="w-32 h-2 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '85%' }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full premium-gradient"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1 space-y-6">
                  <motion.div 
                    whileHover={{ rotateY: 5, rotateX: 5 }}
                    className="glass-dark p-8 rounded-2xl text-center neon-border relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="relative inline-block mb-6">
                      <div className="w-32 h-32 rounded-full p-1 premium-gradient animate-pulse">
                        <img src="https://picsum.photos/seed/alex/120/120" className="w-full h-full rounded-full border-4 border-dark-bg object-cover" referrerPolicy="no-referrer" alt="profile" />
                      </div>
                      <button className="absolute bottom-0 right-0 p-2 premium-gradient text-white rounded-full shadow-lg hover:scale-110 transition-transform">
                        <Settings size={16} />
                      </button>
                    </div>
                    <h3 className="text-2xl font-bold text-white">Alex Johnson</h3>
                    <p className="text-sm text-soft-gray/40">Student ID: S001 • 3rd Year</p>
                    
                    <div className="mt-8 flex flex-wrap justify-center gap-2">
                      {STUDENTS[0].interests.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-soft-gray/60 hover:border-primary-purple hover:text-primary-purple transition-all cursor-default">
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 pt-8 border-t border-white/5 grid grid-cols-2 gap-4">
                      <div className="text-center">
                        <p className="text-xl font-bold text-white">101A</p>
                        <p className="text-[10px] font-bold text-soft-gray/40 uppercase">Room</p>
                      </div>
                      <div className="text-center">
                        <p className="text-xl font-bold text-white">Premium</p>
                        <p className="text-[10px] font-bold text-soft-gray/40 uppercase">Plan</p>
                      </div>
                    </div>
                  </motion.div>

                  <div className="glass-dark p-6 rounded-2xl neon-border">
                    <h4 className="text-sm font-bold text-white mb-4 flex items-center gap-2">
                      <TrendingUp size={16} className="text-primary-purple" /> Recent Activity
                    </h4>
                    <div className="space-y-4">
                      {[
                        { action: 'Profile Updated', time: '2 hours ago' },
                        { action: 'Payment Successful', time: '1 day ago' },
                        { action: 'Complaint Resolved', time: '3 days ago' },
                      ].map((act, i) => (
                        <div key={i} className="flex justify-between items-center text-xs">
                          <span className="text-soft-gray/60">{act.action}</span>
                          <span className="text-soft-gray/30">{act.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-2 space-y-6">
                  <div className="glass-dark p-8 rounded-2xl neon-border">
                    <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                      <User size={20} className="text-primary-purple" /> Personal Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Full Name</label>
                        <input type="text" defaultValue="Alex Johnson" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Email Address</label>
                        <input type="email" defaultValue="alex@example.com" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Phone Number</label>
                        <input type="text" defaultValue="+1 234 567 890" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Course / Major</label>
                        <input type="text" defaultValue="Computer Science" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all" />
                      </div>
                    </div>

                    <h4 className="text-lg font-bold text-white mt-10 mb-6 flex items-center gap-2">
                      <Users size={20} className="text-primary-purple" /> Emergency & Guardian
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Guardian Name</label>
                        <input type="text" defaultValue="John Johnson" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Emergency Contact</label>
                        <input type="text" defaultValue="+1 987 654 321" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all" />
                      </div>
                    </div>

                    <motion.button 
                      whileTap={{ scale: 0.95 }}
                      className="mt-10 px-10 py-4 premium-gradient text-white rounded-xl font-bold shadow-lg shadow-primary-purple/30 hover:scale-105 transition-all ripple"
                    >
                      Save Profile Changes
                    </motion.button>
                  </div>

                  <div className="glass-dark p-8 rounded-2xl neon-border">
                    <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                      <Lock size={20} className="text-primary-purple" /> Security & Privacy
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary-purple/30 transition-all group cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-primary-purple/10 rounded-lg text-primary-purple">
                            <Lock size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-white">Two-Factor Authentication</p>
                            <p className="text-xs text-soft-gray/40">Add an extra layer of security to your account.</p>
                          </div>
                        </div>
                        <button 
                          onClick={() => setNotifSettings({...notifSettings, receive: !notifSettings.receive})}
                          className={cn(
                            "w-12 h-6 rounded-full transition-all relative",
                            notifSettings.receive ? "premium-gradient" : "bg-white/10"
                          )}
                        >
                          <motion.div 
                            animate={{ x: notifSettings.receive ? 24 : 4 }}
                            className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg" 
                          />
                        </button>
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-primary-purple/30 transition-all group cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-secondary-blue/10 rounded-lg text-secondary-blue">
                            <Eye size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-white">Profile Visibility</p>
                            <p className="text-xs text-soft-gray/40">Control who can see your interests and course info.</p>
                          </div>
                        </div>
                        <button className="text-xs font-bold text-primary-purple hover:underline">Manage</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
      <ChatbotButton />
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
