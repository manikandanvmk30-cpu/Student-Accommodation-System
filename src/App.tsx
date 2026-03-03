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
  User,
  ArrowRight,
  ArrowLeft,
  ArrowDown,
  ChevronDown,
  CheckCircle2,
  Github,
  Chrome,
  Smartphone,
  ShieldCheck,
  Zap,
  Bot,
  Paperclip,
  Smile,
  ChevronLeft,
  Calendar,
  Clock,
  ArrowDownCircle,
  FileText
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

// --- Components ---

const ArrowButton = ({ direction = 'next', onClick, label, variant = 'gradient' }: any) => {
  const isNext = direction === 'next';
  const isBack = direction === 'back';
  const isDown = direction === 'down';
  const isDownload = direction === 'download';

  if (isDown) {
    return (
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="flex flex-col items-center gap-2 cursor-pointer opacity-60 hover:opacity-100 transition-opacity"
        onClick={onClick}
      >
        <span className="text-[10px] uppercase font-bold tracking-widest text-white">Scroll Down</span>
        <ArrowDown size={20} className="text-white" />
      </motion.div>
    );
  }

  if (isDownload) {
    const [downloading, setDownloading] = useState(false);
    const [done, setDone] = useState(false);

    const handleDownload = () => {
      setDownloading(true);
      setTimeout(() => {
        setDownloading(false);
        setDone(true);
        setTimeout(() => setDone(false), 2000);
      }, 2000);
    };

    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleDownload}
        className="flex items-center gap-3 px-6 py-3 glass-dark rounded-xl border border-white/10 text-white group relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
              <CheckCircle2 className="text-emerald-500" size={20} />
            </motion.div>
          ) : downloading ? (
            <motion.div key="loading" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
              <Zap className="text-primary-purple" size={20} />
            </motion.div>
          ) : (
            <motion.div key="arrow" whileHover={{ y: 3 }}>
              <ArrowDown size={20} className="group-hover:text-primary-purple transition-colors" />
            </motion.div>
          )}
        </AnimatePresence>
        <span className="font-bold text-sm">{done ? 'Downloaded' : downloading ? 'Downloading...' : label || 'Download Receipt'}</span>
        {downloading && (
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2 }}
            className="absolute bottom-0 left-0 h-1 premium-gradient"
          />
        )}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all group",
        variant === 'gradient' ? "premium-gradient text-white shadow-lg shadow-primary-purple/20" : "border-2 border-white/10 text-white hover:bg-white/5"
      )}
    >
      {isBack && <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />}
      <span>{label}</span>
      {isNext && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
    </motion.button>
  );
};

const AuthPage = ({ onLogin }: { onLogin: () => void }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    
    // Simulate error for demo if email is 'error@test.com'
    const formData = new FormData(e.target as HTMLFormElement);
    if (formData.get('email') === 'error@test.com') {
      setTimeout(() => {
        setLoading(false);
        setError(true);
        setTimeout(() => setError(false), 500);
      }, 1000);
      return;
    }

    setTimeout(() => {
      setSuccess(true);
      setTimeout(() => {
        setLoading(false);
        onLogin();
      }, 1000);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-dark-bg overflow-hidden relative">
      {/* Left Side: Illustration & Branding */}
      <div className="hidden lg:flex lg:w-1/2 premium-gradient relative items-center justify-center p-20 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          {[...Array(30)].map((_, i) => (
            <motion.div 
              key={i}
              animate={{ 
                y: [Math.random() * 100, Math.random() * -100],
                opacity: [0.2, 0.5, 0.2]
              }}
              transition={{ repeat: Infinity, duration: Math.random() * 5 + 5 }}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{ left: Math.random() * 100 + '%', top: Math.random() * 100 + '%' }}
            />
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-center"
        >
          <div className="w-24 h-24 bg-white/10 backdrop-blur-xl rounded-3xl flex items-center justify-center mx-auto mb-8 border border-white/20 shadow-2xl">
            <Home className="text-white" size={48} />
          </div>
          <h1 className="text-6xl font-black text-white mb-6 tracking-tighter">SAMS <span className="text-white/60">PREMIUM</span></h1>
          <p className="text-xl text-white/80 max-w-md mx-auto leading-relaxed">
            Experience the next generation of student accommodation management. Seamless, secure, and sophisticated.
          </p>
          
          <div className="mt-12 grid grid-cols-3 gap-8">
            {[
              { icon: ShieldCheck, label: 'Secure' },
              { icon: Zap, label: 'Fast' },
              { icon: Users, label: 'Social' }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="flex flex-col items-center gap-2"
              >
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center border border-white/10">
                  <item.icon className="text-white" size={20} />
                </div>
                <span className="text-xs font-bold text-white/60 uppercase tracking-widest">{item.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <ArrowButton direction="down" />
        </div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-20 bg-dark-bg relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary-purple/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-blue/10 blur-[120px] rounded-full" />
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ 
            opacity: 1, 
            x: error ? [0, -10, 10, -10, 10, 0] : 0 
          }}
          transition={{ duration: 0.6, x: { duration: 0.4 } }}
          className="w-full max-w-md glass-dark p-10 rounded-[32px] neon-border relative z-10"
        >
          {/* Mode Toggle */}
          <div className="flex bg-white/5 p-1 rounded-2xl mb-10 relative">
            <motion.div 
              animate={{ x: mode === 'login' ? 0 : '100%' }}
              className="absolute top-1 left-1 bottom-1 w-[calc(50%-4px)] premium-gradient rounded-xl shadow-lg"
            />
            <button 
              onClick={() => setMode('login')}
              className={cn(
                "flex-1 py-3 text-sm font-bold rounded-xl relative z-10 transition-colors",
                mode === 'login' ? "text-white" : "text-soft-gray/40 hover:text-white"
              )}
            >
              Login
            </button>
            <button 
              onClick={() => setMode('signup')}
              className={cn(
                "flex-1 py-3 text-sm font-bold rounded-xl relative z-10 transition-colors",
                mode === 'signup' ? "text-white" : "text-soft-gray/40 hover:text-white"
              )}
            >
              Sign Up
            </button>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">
              {mode === 'login' ? 'Welcome Back' : 'Create Account'}
            </h2>
            <p className="text-soft-gray/40 text-sm">
              {mode === 'login' ? 'Enter your credentials to access your dashboard.' : 'Join the most advanced student community today.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {mode === 'signup' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-soft-gray/60 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-gray/40 group-focus-within:text-primary-purple transition-colors" size={18} />
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple/50 focus:border-primary-purple text-white transition-all"
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-bold text-soft-gray/60 uppercase tracking-widest ml-1">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-gray/40 group-focus-within:text-primary-purple transition-colors" size={18} />
                <input 
                  required
                  name="email"
                  type="email" 
                  placeholder="alex@example.com"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple/50 focus:border-primary-purple text-white transition-all"
                />
              </div>
            </div>

            {mode === 'signup' && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-soft-gray/60 uppercase tracking-widest ml-1">Course</label>
                  <input 
                    required
                    type="text" 
                    placeholder="B.Tech"
                    className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple/50 focus:border-primary-purple text-white transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-soft-gray/60 uppercase tracking-widest ml-1">Year</label>
                  <select className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple/50 focus:border-primary-purple text-white transition-all appearance-none">
                    <option className="bg-dark-bg">1st Year</option>
                    <option className="bg-dark-bg">2nd Year</option>
                    <option className="bg-dark-bg">3rd Year</option>
                    <option className="bg-dark-bg">4th Year</option>
                  </select>
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-xs font-bold text-soft-gray/60 uppercase tracking-widest ml-1">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-gray/40 group-focus-within:text-primary-purple transition-colors" size={18} />
                <input 
                  required
                  type={showPass ? 'text' : 'password'} 
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple/50 focus:border-primary-purple text-white transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-soft-gray/40 hover:text-white transition-colors"
                >
                  {showPass ? <Eye size={18} /> : <Eye size={18} className="opacity-40" />}
                </button>
              </div>
            </div>

            {mode === 'login' ? (
              <div className="flex items-center justify-between px-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <div className="w-5 h-5 rounded-lg border-2 border-white/10 flex items-center justify-center group-hover:border-primary-purple transition-colors">
                    <input type="checkbox" className="hidden" />
                    <div className="w-2 h-2 bg-primary-purple rounded-sm opacity-0 group-hover:opacity-20 transition-opacity" />
                  </div>
                  <span className="text-xs text-soft-gray/40 group-hover:text-soft-gray/60 transition-colors">Remember me</span>
                </label>
                <button type="button" className="text-xs font-bold text-primary-purple hover:underline">Forgot Password?</button>
              </div>
            ) : (
              <label className="flex items-center gap-3 px-1 cursor-pointer group">
                <input type="checkbox" required className="w-5 h-5 rounded-lg bg-white/5 border-white/10 text-primary-purple focus:ring-primary-purple" />
                <span className="text-xs text-soft-gray/40">I agree to the <span className="text-primary-purple font-bold">Terms & Conditions</span></span>
              </label>
            )}

            <motion.button
              whileHover={{ scale: 1.02, boxShadow: '0 20px 40px -10px rgba(124, 58, 237, 0.3)' }}
              whileTap={{ scale: 0.98 }}
              disabled={loading}
              className={cn(
                "w-full py-4 rounded-2xl font-bold shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-50",
                success ? "bg-emerald-500 text-white shadow-emerald-500/20" : "premium-gradient text-white shadow-primary-purple/20"
              )}
            >
              {success ? (
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                  <CheckCircle2 size={24} />
                </motion.div>
              ) : loading ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                  <Zap size={20} />
                </motion.div>
              ) : (
                <>
                  <span>{mode === 'login' ? 'Sign In' : 'Create Account'}</span>
                  <ArrowRight size={20} />
                </>
              )}
            </motion.button>

            <div className="relative my-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-white/5"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-dark-bg px-4 text-soft-gray/30 font-bold tracking-widest">Or continue with</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button type="button" className="flex items-center justify-center gap-3 py-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all text-white font-bold text-sm">
                <Chrome size={18} />
                Google
              </button>
              <button type="button" className="flex items-center justify-center gap-3 py-3 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all text-white font-bold text-sm">
                <Github size={18} />
                GitHub
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

const AnimatedCounter = ({ value, duration = 2 }: { value: string | number, duration?: number }) => {
  const [count, setCount] = useState(0);
  const target = typeof value === 'string' ? parseInt(value.replace(/[^0-9]/g, '')) : value;
  const prefix = typeof value === 'string' ? value.match(/^[^0-9]*/)?.[0] : '';
  const suffix = typeof value === 'string' ? value.match(/[0-9]*([^0-9]*)$/)?.[1] : '';

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;

    let totalMiliseconds = duration * 1000;
    let incrementTime = (totalMiliseconds / end);

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target, duration]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

const StatCard = ({ title, value, change, icon: Icon, trend, loading }: any) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.02 }}
    className="glass-dark p-6 rounded-2xl flex flex-col gap-4 neon-border"
  >
    {loading ? (
      <div className="space-y-4">
        <div className="flex justify-between">
          <div className="w-12 h-12 skeleton rounded-xl" />
          <div className="w-16 h-6 skeleton rounded-full" />
        </div>
        <div className="space-y-2">
          <div className="w-24 h-4 skeleton" />
          <div className="w-32 h-8 skeleton" />
        </div>
      </div>
    ) : (
      <>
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
          <h3 className="text-3xl font-bold text-white mt-1">
            <AnimatedCounter value={value} />
          </h3>
        </div>
      </>
    )}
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
  const [toasts, setToasts] = useState<any[]>([]);

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    addToast('Message sent!', 'success');
    setChatMessage('');
  };

  const addToast = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4000);
  };

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setIsLoggedIn(true);
      setLoading(false);
      addToast('Welcome back, Alex!', 'success');
    }, 1500);
  };

  if (!isLoggedIn) {
    return <AuthPage onLogin={handleLogin} />;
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
        <div className="p-6 space-y-8 max-w-7xl mx-auto relative">
          {/* Toasts */}
          <div className="toast-container">
            <AnimatePresence>
              {toasts.map(toast => (
                <motion.div
                  key={toast.id}
                  initial={{ opacity: 0, x: 50, scale: 0.9 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 20, scale: 0.9 }}
                  className="toast"
                >
                  <div className={cn(
                    "p-2 rounded-lg",
                    toast.type === 'success' ? "bg-emerald-500/20 text-emerald-500" :
                    toast.type === 'error' ? "bg-rose-500/20 text-rose-500" : "bg-primary-purple/20 text-primary-purple"
                  )}>
                    {toast.type === 'success' ? <CheckCircle2 size={18} /> : 
                     toast.type === 'error' ? <Zap size={18} /> : <Bell size={18} />}
                  </div>
                  <p className="text-sm font-bold text-white">{toast.message}</p>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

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
                <StatCard title="Room Number" value="101A" change="100" icon={Home} trend="up" loading={loading} />
                <StatCard title="Payment Due" value="$1,200" change="5" icon={CreditCard} trend="down" loading={loading} />
                <StatCard title="Unread Messages" value="2" change="12" icon={MessageSquare} trend="up" loading={loading} />
                <StatCard title="System Status" value="Optimal" change="99" icon={Bell} trend="up" loading={loading} />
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
                <div className="overflow-x-auto">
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
                <div className="p-6 border-t border-white/5 flex items-center justify-between">
                  <p className="text-xs text-soft-gray/40 font-bold uppercase tracking-widest">Showing 5 of 24 invoices</p>
                  <div className="flex items-center gap-2">
                    <ArrowButton direction="left" onClick={() => addToast('Previous page', 'info')} />
                    <div className="flex items-center gap-1 px-4">
                      <span className="w-8 h-8 flex items-center justify-center rounded-lg bg-primary-purple text-white font-bold text-xs">1</span>
                      <span className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-soft-gray/40 font-bold text-xs cursor-pointer">2</span>
                      <span className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-white/5 text-soft-gray/40 font-bold text-xs cursor-pointer">3</span>
                    </div>
                    <ArrowButton direction="right" onClick={() => addToast('Next page', 'info')} />
                  </div>
                </div>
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
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-soft-gray/40 hover:text-primary-purple transition-colors"><Paperclip size={20} /></button>
                      <button className="p-2 text-soft-gray/40 hover:text-primary-purple transition-colors"><Smile size={20} /></button>
                    </div>
                    <div className="flex-1 relative">
                      <input 
                        type="text" 
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Type your message..."
                        className="w-full pl-4 pr-12 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all"
                      />
                      <button 
                        onClick={handleSendMessage}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-soft-gray/40 hover:text-primary-purple transition-colors"
                      >
                        <ArrowRight size={20} />
                      </button>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleSendMessage}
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
                    <h4 className="text-sm font-bold text-white mb-6 flex items-center gap-2">
                      <TrendingUp size={16} className="text-primary-purple" /> Activity Timeline
                    </h4>
                    <div className="relative space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5">
                      {[
                        { action: 'Profile Updated', time: '2 hours ago', icon: User, color: 'text-primary-purple' },
                        { action: 'Payment Successful', time: '1 day ago', icon: CreditCard, color: 'text-emerald-500' },
                        { action: 'Complaint Resolved', time: '3 days ago', icon: MessageSquare, color: 'text-secondary-blue' },
                      ].map((act, i) => (
                        <div key={i} className="relative pl-8 group">
                          <div className={cn(
                            "absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-dark-bg z-10 transition-all group-hover:scale-125",
                            i === 0 ? "bg-primary-purple" : "bg-white/10"
                          )} />
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-white group-hover:text-primary-purple transition-colors">{act.action}</span>
                            <span className="text-[10px] text-soft-gray/30 uppercase font-bold mt-1 flex items-center gap-1">
                              <Clock size={10} /> {act.time}
                            </span>
                          </div>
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
