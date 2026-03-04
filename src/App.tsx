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
  EyeOff,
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
  Shield,
  ShieldAlert,
  ShieldCheck,
  Zap,
  Bot,
  Paperclip,
  Smile,
  ChevronLeft,
  Calendar,
  Clock,
  ArrowDownCircle,
  FileText,
  Wifi,
  Wind,
  Monitor,
  Coffee,
  Phone,
  Video,
  Send,
  Mic,
  Camera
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

const COLORS = ['#A63A50', '#7C3AED', '#111827'];
const EXCHANGE_RATE = 83.45; // 1 USD = 83.45 INR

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

const RevenueAnalysis = () => {
  const [filter, setFilter] = useState('Last Month');
  const [data, setData] = useState(REVENUE_DATA);

  const filters = ['Today', 'Last Week', 'Last Month', 'Last Year'];

  useEffect(() => {
    const newData = REVENUE_DATA.map(item => ({
      ...item,
      revenue: Math.floor(item.revenue * (0.8 + Math.random() * 0.4))
    }));
    setData(newData);
  }, [filter]);

  return (
    <div className="glass-dark p-8 rounded-[32px] neon-border">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h3 className="text-xl font-bold text-white">Revenue Analysis</h3>
          <p className="text-sm text-soft-gray/40">Financial performance overview</p>
        </div>
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/5">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold transition-all",
                filter === f ? "bg-maroon-light text-white shadow-lg shadow-maroon-light/20" : "text-soft-gray/40 hover:text-white"
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#A63A50" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#A63A50" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ffffff05" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#E5E7EB40', fontSize: 10 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#E5E7EB40', fontSize: 10 }} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                itemStyle={{ fontSize: '12px', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#A63A50" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
            <p className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest mb-2">Total Revenue</p>
            <h4 className="text-3xl font-black text-white">$42,850</h4>
            <div className="flex items-center gap-2 mt-2 text-emerald-500">
              <TrendingUp size={16} />
              <span className="text-xs font-bold">+12.5% from last period</span>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-white/5 border border-white/5">
            <p className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest mb-2">Average per Room</p>
            <h4 className="text-3xl font-black text-white">$1,150</h4>
            <div className="flex items-center gap-2 mt-2 text-primary-purple">
              <TrendingDown size={16} />
              <span className="text-xs font-bold">-2.1% from last period</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RecentActivity = () => {
  const activities = [
    { icon: CreditCard, title: 'Payment Completed', user: 'Sarah Miller', time: '2 mins ago', status: 'Success', color: 'text-emerald-500' },
    { icon: MessageSquare, title: 'Complaint Raised', user: 'John Doe', time: '1 hour ago', status: 'Open', color: 'text-maroon-light' },
    { icon: Home, title: 'Room Transfer Request', user: 'Emma Wilson', time: '3 hours ago', status: 'Pending', color: 'text-primary-purple' },
    { icon: Bell, title: 'System Update', user: 'Admin', time: '5 hours ago', status: 'Info', color: 'text-blue-500' },
  ];

  return (
    <div className="glass-dark p-8 rounded-[32px] neon-border">
      <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((act, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group"
          >
            <div className="flex items-center gap-4">
              <div className={cn("p-3 rounded-xl bg-white/5", act.color)}>
                <act.icon size={20} />
              </div>
              <div>
                <p className="font-bold text-white text-sm">{act.title}</p>
                <p className="text-xs text-soft-gray/40">{act.user} • {act.time}</p>
              </div>
            </div>
            <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest", act.color, "bg-white/5")}>
              {act.status}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const ArrowButton = ({ direction = 'next', onClick, label, variant = 'maroon' }: any) => {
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
        whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(166, 58, 80, 0.3)' }}
        whileTap={{ scale: 0.95 }}
        onClick={handleDownload}
        className="flex items-center gap-3 px-6 py-3 glass-dark rounded-xl border border-maroon-light/20 text-white group relative overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
              <CheckCircle2 className="text-emerald-500" size={20} />
            </motion.div>
          ) : downloading ? (
            <motion.div key="loading" animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
              <Zap className="text-maroon-light" size={20} />
            </motion.div>
          ) : (
            <motion.div key="arrow" whileHover={{ y: 3 }}>
              <ArrowDown size={20} className="group-hover:text-maroon-light transition-colors" />
            </motion.div>
          )}
        </AnimatePresence>
        <span className="font-bold text-sm">{done ? 'Downloaded' : downloading ? 'Downloading...' : label || 'Download Receipt'}</span>
        {downloading && (
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: '100%' }}
            transition={{ duration: 2 }}
            className="absolute bottom-0 left-0 h-1 bg-maroon-light"
          />
        )}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: isNext ? '0 0 20px rgba(166, 58, 80, 0.4)' : 'none' }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        "flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all group ripple-effect",
        variant === 'maroon' ? "bg-maroon-light text-white shadow-lg shadow-maroon-light/20 hover:bg-black" : 
        variant === 'gradient' ? "premium-gradient text-white shadow-lg shadow-maroon-light/20" :
        "border-2 border-white/10 text-white hover:bg-white/5"
      )}
    >
      {isBack && <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />}
      <span>{label}</span>
      {isNext && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
    </motion.button>
  );
};

const PasswordStrength = ({ password }: { password: string }) => {
  const getStrength = (pass: string) => {
    if (!pass) return { score: 0, label: 'None', color: 'bg-white/10' };
    let score = 0;
    if (pass.length > 6) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    
    if (score < 2) return { score: 1, label: 'Weak', color: 'bg-rose-500' };
    if (score < 4) return { score: 2, label: 'Medium', color: 'bg-amber-500' };
    return { score: 3, label: 'Strong', color: 'bg-emerald-500' };
  };

  const strength = getStrength(password);

  return (
    <div className="space-y-2 mt-2">
      <div className="flex justify-between items-center">
        <span className="text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Password Strength: {strength.label}</span>
      </div>
      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden flex gap-1">
        {[1, 2, 3].map((i) => (
          <div 
            key={i}
            className={cn(
              "h-full flex-1 transition-all duration-500",
              i <= strength.score ? strength.color : "bg-white/5"
            )}
          />
        ))}
      </div>
    </div>
  );
};

const AuthPage = ({ onLogin }: { onLogin: () => void }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    
    // Simulate error for demo if email is 'error@test.com'
    const formData = new FormData(e.target as HTMLFormElement);
    
    if (mode === 'signup' && password !== confirmPassword) {
      setTimeout(() => {
        setLoading(false);
        setError(true);
        setTimeout(() => setError(false), 500);
      }, 500);
      return;
    }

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
          className={cn(
            "w-full max-w-md glass-dark p-10 rounded-[32px] neon-border relative z-10",
            error && "shake"
          )}
        >
          {/* Mode Toggle */}
          <div className="flex bg-white/5 p-1 rounded-2xl mb-10 relative">
            <motion.div 
              animate={{ x: mode === 'login' ? 0 : '100%' }}
              className="absolute top-1 left-1 bottom-1 w-[calc(50%-4px)] premium-gradient rounded-xl shadow-lg"
            />
            <button 
              onClick={() => { setMode('login'); setError(false); }}
              className={cn(
                "flex-1 py-3 text-sm font-bold rounded-xl relative z-10 transition-colors",
                mode === 'login' ? "text-white" : "text-soft-gray/40 hover:text-white"
              )}
            >
              Login
            </button>
            <button 
              onClick={() => { setMode('signup'); setError(false); }}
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple/50 focus:border-primary-purple text-white transition-all"
                />
                <button 
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-soft-gray/40 hover:text-white transition-colors p-1"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={showPass ? 'eye' : 'eye-off'}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.2 }}
                    >
                      {showPass ? <Eye size={18} /> : <EyeOff size={18} />}
                    </motion.div>
                  </AnimatePresence>
                </button>
              </div>
              {mode === 'signup' && <PasswordStrength password={password} />}
            </div>

            {mode === 'signup' && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-soft-gray/60 uppercase tracking-widest ml-1">Confirm Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-gray/40 group-focus-within:text-primary-purple transition-colors" size={18} />
                  <input 
                    required
                    type={showConfirmPass ? 'text' : 'password'} 
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className={cn(
                      "w-full pl-12 pr-12 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple/50 focus:border-primary-purple text-white transition-all",
                      confirmPassword && password !== confirmPassword && "ring-2 ring-rose-500/50 border-rose-500"
                    )}
                  />
                  <button 
                    type="button"
                    onClick={() => setShowConfirmPass(!showConfirmPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-soft-gray/40 hover:text-white transition-colors p-1"
                  >
                    {showConfirmPass ? <Eye size={18} /> : <EyeOff size={18} />}
                  </button>
                </div>
                {confirmPassword && password !== confirmPassword && (
                  <p className="text-[10px] text-rose-500 font-bold uppercase tracking-widest ml-1">Passwords do not match</p>
                )}
              </div>
            )}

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

const RoomTransferModal = ({ isOpen, onClose, onSubmit }: any) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleFormSubmit = (e: any) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onSubmit();
        onClose();
      }, 2000);
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-dark-bg/80 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-lg glass-dark p-8 rounded-[32px] neon-border relative z-10 overflow-hidden"
          >
            {success ? (
              <div className="text-center py-10 space-y-6">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto"
                >
                  <CheckCircle2 size={48} />
                </motion.div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-white">Request Submitted!</h3>
                  <p className="text-soft-gray/40">Your room transfer request is now pending review.</p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold text-white">Request Room <span className="premium-gradient-text">Transfer</span></h3>
                  <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <form onSubmit={handleFormSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-soft-gray/60 uppercase tracking-widest ml-1">Preferred Room Type</label>
                    <select required className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all appearance-none">
                      <option className="bg-dark-bg">Single Premium</option>
                      <option className="bg-dark-bg">Double Sharing</option>
                      <option className="bg-dark-bg">Triple Sharing</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-soft-gray/60 uppercase tracking-widest ml-1">Preferred Floor</label>
                    <select required className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all appearance-none">
                      <option className="bg-dark-bg">1st Floor</option>
                      <option className="bg-dark-bg">2nd Floor</option>
                      <option className="bg-dark-bg">3rd Floor</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-soft-gray/60 uppercase tracking-widest ml-1">Reason for Transfer</label>
                    <textarea 
                      required
                      rows={3}
                      placeholder="Please explain why you want to transfer..."
                      className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-primary-purple text-white transition-all resize-none"
                    />
                  </div>

                  <button 
                    disabled={loading}
                    className="w-full py-4 premium-gradient text-white rounded-2xl font-bold shadow-xl shadow-primary-purple/20 flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    {loading ? (
                      <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }}>
                        <Zap size={20} />
                      </motion.div>
                    ) : (
                      <>
                        <span>Submit Request</span>
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const CountdownTimer = ({ targetDate }: { targetDate: string }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-2">
      {[
        { label: 'D', value: timeLeft.days },
        { label: 'H', value: timeLeft.hours },
        { label: 'M', value: timeLeft.minutes },
        { label: 'S', value: timeLeft.seconds }
      ].map((item, i) => (
        <div key={i} className="flex flex-col items-center">
          <div className="bg-white/5 border border-white/10 rounded-lg px-2 py-1 min-w-[32px] text-center">
            <span className="text-sm font-bold text-white">{item.value.toString().padStart(2, '0')}</span>
          </div>
          <span className="text-[8px] font-bold text-soft-gray/40 mt-1 uppercase">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

const DashboardRow = ({ icon: Icon, title, value, actionLabel, onAction, children, delay = 0 }: any) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay }}
    whileHover={{ y: -5, scale: 1.01 }}
    className="glass-dark p-6 rounded-2xl neon-border flex items-center justify-between group relative overflow-hidden gap-6"
  >
    <div className="absolute inset-0 bg-gradient-to-r from-maroon-light/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
    
    <div className="flex items-center gap-6 relative z-10 min-w-[240px]">
      <div className="p-4 rounded-2xl bg-maroon-light/10 text-maroon-light shadow-lg shadow-maroon-light/10 group-hover:scale-110 transition-transform">
        <Icon size={28} />
      </div>
      <div>
        <p className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest mb-1">{title}</p>
        <div className="flex items-center gap-4">
          <h3 className="text-2xl font-black text-white">{value}</h3>
          {children}
        </div>
      </div>
    </div>

    <div className="relative z-10 pr-2">
      <ArrowButton label={actionLabel} onClick={onAction} />
    </div>
  </motion.div>
);

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [loading, setLoading] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  
  // Settings State
  const [notifSettings, setNotifSettings] = useState({
    receive: true,
    messages: true,
    sound: true,
    email: true,
    sms: false
  });

  const [privacySettings, setPrivacySettings] = useState({
    public: true,
    roommates: true,
    activity: true,
    sharing: false
  });

  const [themeAccent, setThemeAccent] = useState('maroon');

  // Payments State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(INVOICES.length / itemsPerPage);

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
    <div className={cn("min-h-screen flex bg-dark-bg text-white-text selection:bg-maroon-light/30", darkMode ? "dark" : "")}>
      <div className="animated-bg" />
      
      {/* Sidebar */}
      <aside className={cn(
        "glass-dark border-r border-white/5 transition-all duration-500 flex flex-col z-50 fixed lg:relative h-full",
        sidebarCollapsed ? "w-20" : "w-72",
        !sidebarCollapsed && "shadow-2xl shadow-black/50"
      )}>
        <div className="p-6 flex items-center justify-between">
          {!sidebarCollapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
              <div className="w-10 h-10 premium-gradient rounded-xl flex items-center justify-center shadow-lg shadow-maroon-light/20">
                <Home className="text-white" size={24} />
              </div>
              <span className="font-black text-xl tracking-tighter text-white">SAMS <span className="text-maroon-light">PRO</span></span>
            </motion.div>
          )}
          <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-colors">
            {sidebarCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
          <SidebarItem icon={LayoutDashboard} label="Dashboard" active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={Home} label="Rooms" active={activeTab === 'Rooms'} onClick={() => setActiveTab('Rooms')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={CreditCard} label="Payments" active={activeTab === 'Payments'} onClick={() => setActiveTab('Payments')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={MessageSquare} label="Messages" active={activeTab === 'Messages'} onClick={() => setActiveTab('Messages')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={Bell} label="Complaints" active={activeTab === 'Complaints'} onClick={() => setActiveTab('Complaints')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={User} label="Profile" active={activeTab === 'Profile'} onClick={() => setActiveTab('Profile')} collapsed={sidebarCollapsed} />
          <SidebarItem icon={Settings} label="Settings" active={activeTab === 'Settings'} onClick={() => setActiveTab('Settings')} collapsed={sidebarCollapsed} />
        </nav>

        <div className="p-4 border-t border-white/5">
          <button onClick={() => setIsLoggedIn(false)} className="flex items-center gap-4 px-4 py-3 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-all w-full group">
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            {!sidebarCollapsed && <span className="font-bold">Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 transition-all duration-300 min-w-0">
        {/* Navbar */}
        <header className="glass-dark border-b border-white/5 p-6 flex items-center justify-between sticky top-0 z-40">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="relative max-w-md w-full hidden md:block">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-gray/40" size={18} />
                <input type="text" placeholder="Search anything..." className="w-full pl-12 pr-4 py-2 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button onClick={() => setDarkMode(!darkMode)} className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-colors">
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <div className="relative">
                <button onClick={() => setActiveTab('Notifications')} className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-colors relative">
                  <Bell size={20} />
                  <span className="absolute top-2 right-2 w-2 h-2 bg-maroon-light rounded-full border-2 border-dark-bg" />
                </button>
              </div>
              <div className="h-8 w-[1px] bg-white/5 mx-2" />
              <div className="flex items-center gap-3 pl-2">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-white">Alex Johnson</p>
                  <p className="text-[10px] text-soft-gray/40 uppercase font-bold">Premium Resident</p>
                </div>
                <img src="https://picsum.photos/seed/alex/40/40" className="w-10 h-10 rounded-xl border border-white/10" referrerPolicy="no-referrer" alt="avatar" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto relative">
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
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-bold text-white">Welcome, <span className="premium-gradient-text">Alex Johnson</span></h1>
                  <p className="text-soft-gray/40 mt-1">Your premium accommodation dashboard is ready.</p>
                </div>
                <div className="flex items-center gap-3">
                  <ArrowButton label="Pay Fees" onClick={() => setActiveTab('Payments')} variant="gradient" />
                  <ArrowButton label="Support" onClick={() => setActiveTab('Complaints')} variant="outline" />
                </div>
              </div>

              {/* Row-wise Dashboard */}
              <div className="space-y-5">
                <DashboardRow 
                  icon={Home} 
                  title="Your Room" 
                  value="101A" 
                  actionLabel="View Details" 
                  onAction={() => setActiveTab('Rooms')}
                  delay={0.1}
                >
                  <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-[10px] font-bold border border-emerald-500/20 uppercase tracking-widest">Occupied</span>
                </DashboardRow>

                <DashboardRow 
                  icon={CreditCard} 
                  title="Payment Due" 
                  value="$1,200" 
                  actionLabel="Pay Now" 
                  onAction={() => setActiveTab('Payments')}
                  delay={0.2}
                >
                  <CountdownTimer targetDate="2024-04-01T00:00:00" />
                </DashboardRow>

                <DashboardRow 
                  icon={MessageSquare} 
                  title="Unread Messages" 
                  value="3" 
                  actionLabel="Open Chat" 
                  onAction={() => setActiveTab('Messages')}
                  delay={0.3}
                >
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <img key={i} src={`https://picsum.photos/seed/${i}/32/32`} className="w-8 h-8 rounded-full border-2 border-dark-bg" referrerPolicy="no-referrer" alt="user" />
                    ))}
                  </div>
                </DashboardRow>

                <DashboardRow 
                  icon={Zap} 
                  title="System Status" 
                  value="All Good" 
                  actionLabel="Check Logs" 
                  onAction={() => addToast('System logs are clear.', 'info')}
                  delay={0.4}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                    <span className="text-xs text-emerald-500 font-bold">Live</span>
                  </div>
                </DashboardRow>
              </div>

              {/* Revenue & Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                  <RevenueAnalysis />
                </div>
                <div>
                  <RecentActivity />
                </div>
              </div>
            </>
          )}

          {activeTab === 'Rooms' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold text-white">Room <span className="text-maroon-light">101A</span></h2>
                  <p className="text-soft-gray/40 mt-1">Premium Single Suite • Block A • Floor 1</p>
                </div>
                <ArrowButton label="Request Transfer" onClick={() => setShowTransferModal(true)} variant="outline" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <div className="glass-dark p-8 rounded-[32px] neon-border">
                    <h3 className="text-xl font-bold text-white mb-6">Roommates</h3>
                    <div className="space-y-4">
                      {[
                        { name: 'Sarah Miller', room: '101B', status: 'In Room', avatar: 'https://picsum.photos/seed/sarah/40/40' },
                        { name: 'John Doe', room: '101C', status: 'Away', avatar: 'https://picsum.photos/seed/john/40/40' },
                      ].map((mate, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                          <div className="flex items-center gap-4">
                            <img src={mate.avatar} className="w-12 h-12 rounded-xl border border-white/10" referrerPolicy="no-referrer" alt="avatar" />
                            <div>
                              <p className="font-bold text-white">{mate.name}</p>
                              <p className="text-xs text-soft-gray/40">Room {mate.room}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={cn("w-2 h-2 rounded-full", mate.status === 'In Room' ? "bg-emerald-500" : "bg-soft-gray/40")} />
                            <span className="text-xs font-bold text-white">{mate.status}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="glass-dark p-8 rounded-[32px] neon-border">
                    <h3 className="text-xl font-bold text-white mb-6">Room Amenities</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                      {[
                        { icon: Wifi, label: 'High-speed WiFi', status: 'Active' },
                        { icon: Wind, label: 'Air Conditioning', status: 'Optimal' },
                        { icon: Monitor, label: 'Smart TV', status: 'Connected' },
                        { icon: Coffee, label: 'Mini Bar', status: 'Stocked' },
                      ].map((amenity, i) => (
                        <div key={i} className="flex flex-col items-center gap-3 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-maroon-light/30 transition-all group">
                          <div className="p-3 rounded-xl bg-maroon-light/10 text-maroon-light group-hover:scale-110 transition-transform">
                            <amenity.icon size={24} />
                          </div>
                          <p className="text-xs font-bold text-white text-center">{amenity.label}</p>
                          <p className="text-[10px] text-emerald-500 uppercase font-bold tracking-widest">{amenity.status}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="glass-dark p-8 rounded-[32px] neon-border">
                    <h3 className="text-xl font-bold text-white mb-6">Quick Actions</h3>
                    <div className="space-y-3">
                      <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-maroon-light hover:border-maroon-light transition-all flex items-center justify-center gap-3 group">
                        <Zap size={20} className="group-hover:animate-pulse" />
                        Report Issue
                      </button>
                      <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                        <User size={20} />
                        Guest Access
                      </button>
                      <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                        <Settings size={20} />
                        Room Settings
                      </button>
                    </div>
                  </div>

                  <div className="glass-dark p-8 rounded-[32px] neon-border overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 premium-gradient opacity-10 blur-3xl -mr-16 -mt-16" />
                    <h3 className="text-xl font-bold text-white mb-2">Inventory</h3>
                    <p className="text-xs text-soft-gray/40 mb-6">Items assigned to your room.</p>
                    <div className="space-y-4">
                      {[
                        { name: 'Study Desk', id: 'INV-9021', status: 'Good' },
                        { name: 'Ergonomic Chair', id: 'INV-9022', status: 'Good' },
                        { name: 'Bed Frame', id: 'INV-9023', status: 'Good' },
                      ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between text-sm">
                          <div>
                            <p className="font-bold text-white">{item.name}</p>
                            <p className="text-[10px] text-soft-gray/40 font-bold uppercase tracking-widest">{item.id}</p>
                          </div>
                          <span className="text-emerald-500 font-bold text-xs">{item.status}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Payments' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white">Financial <span className="premium-gradient-text">Center</span></h2>
                <div className="flex items-center gap-4">
                  <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 flex items-center gap-2">
                    <span className="text-xs font-bold text-soft-gray/40 uppercase">Exchange Rate:</span>
                    <span className="text-xs font-bold text-white">1 USD = ₹{EXCHANGE_RATE}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                  <div className="glass-dark p-8 rounded-[32px] neon-border relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-maroon-light/10 blur-[100px] -mr-32 -mt-32" />
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
                      <div className="space-y-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-maroon-light/20 text-maroon-light">
                            <FileText size={20} />
                          </div>
                          <span className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest">Next Invoice: #INV-004</span>
                        </div>
                        <h3 className="text-4xl font-black text-white">$1,200 <span className="text-xl font-normal text-soft-gray/40">/ ₹{(1200 * EXCHANGE_RATE).toLocaleString()}</span></h3>
                        <p className="text-sm text-soft-gray/40">Due Date: <span className="text-white font-bold">April 01, 2024</span></p>
                      </div>
                      <div className="flex flex-col items-center gap-4">
                        <CountdownTimer targetDate="2024-04-01T00:00:00" />
                        <div className="flex gap-3 w-full">
                          <button className="flex-1 py-4 premium-gradient text-white rounded-2xl font-bold shadow-xl shadow-maroon-light/20 hover:scale-105 transition-all">Pay Now</button>
                          <ArrowButton direction="download" label="Invoice PDF" />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="glass-dark rounded-[32px] overflow-hidden neon-border">
                    <div className="p-8 border-b border-white/5 flex items-center justify-between">
                      <h3 className="text-xl font-bold text-white">Payment History</h3>
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-white/5 rounded-lg text-soft-gray/40"><Filter size={18} /></button>
                        <button className="p-2 hover:bg-white/5 rounded-lg text-soft-gray/40"><Download size={18} /></button>
                      </div>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left">
                        <thead className="bg-white/5">
                          <tr>
                            <th className="px-8 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Invoice ID</th>
                            <th className="px-8 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Amount (USD)</th>
                            <th className="px-8 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Amount (INR)</th>
                            <th className="px-8 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Status</th>
                            <th className="px-8 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Date</th>
                            <th className="px-8 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest text-right">Action</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                          {INVOICES.map((inv) => (
                            <tr key={inv.id} className="hover:bg-white/5 transition-colors group">
                              <td className="px-8 py-6 font-bold text-white">{inv.id}</td>
                              <td className="px-8 py-6 text-sm font-medium text-soft-gray/80">${inv.amount}</td>
                              <td className="px-8 py-6 text-sm font-medium text-soft-gray/40">₹{(inv.amount * EXCHANGE_RATE).toLocaleString()}</td>
                              <td className="px-8 py-6">
                                <span className={cn(
                                  "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                                  inv.status === 'Paid' ? "bg-emerald-500/10 text-emerald-500" : "bg-maroon-light/10 text-maroon-light"
                                )}>
                                  {inv.status}
                                </span>
                              </td>
                              <td className="px-8 py-6 text-sm text-soft-gray/40">{inv.date}</td>
                              <td className="px-8 py-6 text-right">
                                <button className="p-2 text-soft-gray/40 hover:text-maroon-light transition-colors">
                                  <Download size={18} />
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    <div className="p-8 border-t border-white/5 flex items-center justify-between">
                      <p className="text-xs text-soft-gray/40 font-bold uppercase tracking-widest">Showing 3 of 12 invoices</p>
                      <div className="flex items-center gap-4">
                        <ArrowButton direction="back" label="Prev" variant="outline" />
                        <ArrowButton direction="next" label="Next" variant="outline" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="glass-dark p-8 rounded-[32px] neon-border">
                    <h3 className="text-xl font-bold text-white mb-6">Financial Summary</h3>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-soft-gray/40">Total Paid</span>
                        <span className="text-xl font-bold text-emerald-500">$3,600</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-soft-gray/40">Security Deposit</span>
                        <span className="text-xl font-bold text-white">$1,000</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-soft-gray/40">Outstanding Balance</span>
                        <span className="text-xl font-bold text-maroon-light">$1,200</span>
                      </div>
                      <div className="h-[1px] bg-white/5" />
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-white">Total Value</span>
                        <span className="text-2xl font-black text-white">$5,800</span>
                      </div>
                    </div>
                  </div>

                  <div className="glass-dark p-8 rounded-[32px] neon-border overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-32 h-32 premium-gradient opacity-10 blur-3xl -mr-16 -mt-16" />
                    <h3 className="text-xl font-bold text-white mb-2">Auto-Pay</h3>
                    <p className="text-xs text-soft-gray/40 mb-6">Manage your automatic payments.</p>
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5">
                      <div className="flex items-center gap-3">
                        <CreditCard className="text-soft-gray/40" size={20} />
                        <span className="text-sm font-bold text-white">Enabled</span>
                      </div>
                      <div className="w-10 h-5 bg-maroon-light rounded-full relative cursor-pointer">
                        <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Complaints' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-3xl font-bold text-white">Support <span className="premium-gradient-text">Tickets</span></h2>
                  <p className="text-soft-gray/40 mt-1">Track and manage your service requests.</p>
                </div>
                <button className="px-6 py-3 premium-gradient text-white rounded-xl font-bold shadow-lg shadow-maroon-light/20 flex items-center gap-2">
                  <Plus size={20} />
                  New Ticket
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  {[
                    { id: 'TKT-1024', title: 'AC Not Cooling', category: 'Maintenance', status: 'In Progress', date: '2 hours ago', priority: 'High' },
                    { id: 'TKT-1025', title: 'WiFi Connectivity Issue', category: 'IT Support', status: 'Open', date: '5 hours ago', priority: 'Medium' },
                    { id: 'TKT-1020', title: 'Monthly Rent Query', category: 'Billing', status: 'Resolved', date: '2 days ago', priority: 'Low' },
                  ].map((tkt, i) => (
                    <motion.div
                      key={tkt.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass-dark p-6 rounded-2xl border border-white/5 hover:border-maroon-light/30 transition-all group cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <span className="text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">{tkt.id}</span>
                          <span className={cn(
                            "px-2 py-0.5 rounded text-[8px] font-bold uppercase tracking-widest",
                            tkt.priority === 'High' ? "bg-rose-500/20 text-rose-500" :
                            tkt.priority === 'Medium' ? "bg-amber-500/20 text-amber-500" : "bg-emerald-500/20 text-emerald-500"
                          )}>
                            {tkt.priority} Priority
                          </span>
                        </div>
                        <span className="text-xs text-soft-gray/40">{tkt.date}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-lg font-bold text-white group-hover:text-maroon-light transition-colors">{tkt.title}</h4>
                          <p className="text-sm text-soft-gray/40">{tkt.category}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                            tkt.status === 'Resolved' ? "bg-emerald-500/10 text-emerald-500" :
                            tkt.status === 'In Progress' ? "bg-primary-purple/10 text-primary-purple" : "bg-white/5 text-soft-gray/40"
                          )}>
                            {tkt.status}
                          </span>
                          <ChevronRight size={18} className="text-soft-gray/20 group-hover:text-white transition-colors" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="space-y-8">
                  <div className="glass-dark p-8 rounded-[32px] neon-border">
                    <h3 className="text-xl font-bold text-white mb-6">Support Stats</h3>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-soft-gray/40">Open Tickets</span>
                        <span className="text-xl font-bold text-white">2</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-soft-gray/40">Resolved This Month</span>
                        <span className="text-xl font-bold text-emerald-500">14</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-soft-gray/40">Avg. Response Time</span>
                        <span className="text-xl font-bold text-primary-purple">2.4h</span>
                      </div>
                    </div>
                  </div>

                  <div className="glass-dark p-8 rounded-[32px] neon-border">
                    <h3 className="text-xl font-bold text-white mb-4">Need Help?</h3>
                    <p className="text-xs text-soft-gray/40 mb-6">Our support team is available 24/7 for urgent matters.</p>
                    <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 text-white font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                      <Phone size={20} />
                      Call Warden
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'Messages' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="h-[calc(100vh-200px)] flex glass-dark rounded-[32px] overflow-hidden neon-border">
              {/* Chat Sidebar */}
              <div className="w-80 border-r border-white/5 flex flex-col">
                <div className="p-6 border-b border-white/5">
                  <h3 className="text-xl font-bold text-white mb-4">Messages</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-soft-gray/40" size={16} />
                    <input type="text" placeholder="Search chats..." className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border-none outline-none focus:ring-2 focus:ring-maroon-light text-sm text-white" />
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
                  {[
                    { name: 'Sarah Miller', lastMsg: 'Hey, did you check the...', time: '2m', unread: 2, online: true },
                    { name: 'John Doe', lastMsg: 'The meeting is at 6...', time: '1h', unread: 0, online: false },
                    { name: 'Hostel Warden', lastMsg: 'Your request has been...', time: '3h', unread: 0, online: true },
                    { name: 'Maintenance Team', lastMsg: 'We will visit your room...', time: '5h', unread: 1, online: false },
                  ].map((chat, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 rounded-2xl hover:bg-white/5 transition-all cursor-pointer group">
                      <div className="relative">
                        <img src={`https://picsum.photos/seed/${chat.name}/40/40`} className="w-10 h-10 rounded-xl border border-white/10" referrerPolicy="no-referrer" alt="avatar" />
                        {chat.online && <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-dark-bg" />}
                      </div>
                      <div className="flex-1 min-w-0 text-left">
                        <div className="flex justify-between items-center mb-1">
                          <p className="font-bold text-white text-sm truncate">{chat.name}</p>
                          <span className="text-[10px] text-soft-gray/40">{chat.time}</span>
                        </div>
                        <p className="text-xs text-soft-gray/40 truncate">{chat.lastMsg}</p>
                      </div>
                      {chat.unread > 0 && (
                        <div className="w-5 h-5 bg-maroon-light rounded-full flex items-center justify-center">
                          <span className="text-[10px] font-bold text-white">{chat.unread}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Chat Main Area */}
              <div className="flex-1 flex flex-col bg-white/[0.02]">
                <div className="p-6 border-b border-white/5 flex items-center justify-between bg-dark-bg/40">
                  <div className="flex items-center gap-4">
                    <img src="https://picsum.photos/seed/sarah/40/40" className="w-12 h-12 rounded-xl border border-white/10" referrerPolicy="no-referrer" alt="avatar" />
                    <div>
                      <p className="font-bold text-white">Sarah Miller</p>
                      <p className="text-xs text-emerald-500 font-bold">Online</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40"><Phone size={20} /></button>
                    <button className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40"><Video size={20} /></button>
                    <button className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40"><MoreVertical size={20} /></button>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar">
                  <div className="flex justify-center">
                    <span className="px-4 py-1 rounded-full bg-white/5 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Today</span>
                  </div>
                  
                  <div className="flex items-end gap-3 max-w-[70%]">
                    <img src="https://picsum.photos/seed/sarah/32/32" className="w-8 h-8 rounded-lg" referrerPolicy="no-referrer" alt="avatar" />
                    <div className="p-4 rounded-2xl rounded-bl-none bg-white/5 border border-white/5 text-sm text-white">
                      Hey Alex! Did you check the new utility bill? It seems a bit high this month.
                    </div>
                  </div>

                  <div className="flex items-end gap-3 max-w-[70%] ml-auto flex-row-reverse">
                    <img src="https://picsum.photos/seed/alex/32/32" className="w-8 h-8 rounded-lg" referrerPolicy="no-referrer" alt="avatar" />
                    <div className="p-4 rounded-2xl rounded-br-none premium-gradient text-sm text-white shadow-lg shadow-maroon-light/10">
                      Yeah, I noticed that too. I think it's because of the extra AC usage last week.
                    </div>
                  </div>

                  <div className="flex items-end gap-3 max-w-[70%]">
                    <img src="https://picsum.photos/seed/sarah/32/32" className="w-8 h-8 rounded-lg" referrerPolicy="no-referrer" alt="avatar" />
                    <div className="p-4 rounded-2xl rounded-bl-none bg-white/5 border border-white/5 text-sm text-white">
                      That makes sense. We should probably be more careful next time!
                    </div>
                  </div>
                </div>

                <div className="p-6 border-t border-white/5 bg-dark-bg/40">
                  <div className="flex items-center gap-4">
                    <button className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40"><Paperclip size={20} /></button>
                    <div className="flex-1 relative">
                      <input type="text" placeholder="Type your message..." className="w-full pl-4 pr-12 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                      <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-maroon-light text-white rounded-xl shadow-lg shadow-maroon-light/20 hover:scale-105 transition-all">
                        <Send size={20} />
                      </button>
                    </div>
                    <button className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40"><Mic size={20} /></button>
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
                    <p className="text-sm font-bold text-maroon-light">85%</p>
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
                    className="glass-dark p-8 rounded-[32px] text-center neon-border relative overflow-hidden group"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-maroon-light/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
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
                      {['Coding', 'Music', 'Travel', 'Fitness'].map(tag => (
                        <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-bold text-soft-gray/60 hover:border-maroon-light hover:text-maroon-light transition-all cursor-default">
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
                      <TrendingUp size={16} className="text-maroon-light" /> Activity Timeline
                    </h4>
                    <div className="relative space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5">
                      {[
                        { action: 'Profile Updated', time: '2 hours ago', icon: User, color: 'text-maroon-light' },
                        { action: 'Payment Successful', time: '1 day ago', icon: CreditCard, color: 'text-emerald-500' },
                        { action: 'Complaint Resolved', time: '3 days ago', icon: MessageSquare, color: 'text-primary-purple' },
                      ].map((act, i) => (
                        <div key={i} className="relative pl-8 group">
                          <div className={cn(
                            "absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-dark-bg z-10 transition-all group-hover:scale-125",
                            i === 0 ? "bg-maroon-light" : "bg-white/10"
                          )} />
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-white group-hover:text-maroon-light transition-colors">{act.action}</span>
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
                  <div className="glass-dark p-8 rounded-[32px] neon-border">
                    <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                      <User size={20} className="text-maroon-light" /> Personal Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Full Name</label>
                        <input type="text" defaultValue="Alex Johnson" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Email Address</label>
                        <input type="email" defaultValue="alex@example.com" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Phone Number</label>
                        <input type="text" defaultValue="+1 234 567 890" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Course / Major</label>
                        <input type="text" defaultValue="Computer Science" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                      </div>
                    </div>

                    <h4 className="text-lg font-bold text-white mt-10 mb-6 flex items-center gap-2">
                      <Users size={20} className="text-maroon-light" /> Emergency & Guardian
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Guardian Name</label>
                        <input type="text" defaultValue="John Johnson" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-soft-gray/40 uppercase">Emergency Contact</label>
                        <input type="text" defaultValue="+1 987 654 321" className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                      </div>
                    </div>

                    <motion.button 
                      whileTap={{ scale: 0.95 }}
                      className="mt-10 px-10 py-4 premium-gradient text-white rounded-xl font-bold shadow-lg shadow-maroon-light/30 hover:scale-105 transition-all"
                    >
                      Save Profile Changes
                    </motion.button>
                  </div>

                  <div className="glass-dark p-8 rounded-[32px] neon-border">
                    <h4 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                      <Lock size={20} className="text-maroon-light" /> Security & Privacy
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-maroon-light/30 transition-all group cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-maroon-light/10 rounded-lg text-maroon-light">
                            <Lock size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-white">Two-Factor Authentication</p>
                            <p className="text-xs text-soft-gray/40">Add an extra layer of security to your account.</p>
                          </div>
                        </div>
                        <button className="text-xs font-bold text-maroon-light hover:underline">Enable</button>
                      </div>

                      <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:border-maroon-light/30 transition-all group cursor-pointer">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-primary-purple/10 rounded-lg text-primary-purple">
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
          {activeTab === 'Settings' && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-white">Advanced <span className="premium-gradient-text">Settings</span></h2>
                <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Auto-saving enabled</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                <div className="lg:col-span-1 space-y-2">
                  {[
                    { id: 'account', label: 'Account', icon: User },
                    { id: 'notifications', label: 'Notifications', icon: Bell },
                    { id: 'privacy', label: 'Privacy', icon: Eye },
                    { id: 'theme', label: 'Theme', icon: Zap },
                    { id: 'security', label: 'Security', icon: Shield }
                  ].map((item) => (
                    <button 
                      key={item.id}
                      className={cn(
                        "w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all",
                        item.id === 'account' ? "bg-maroon-light text-white shadow-lg shadow-maroon-light/20" : "text-soft-gray/40 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-3 space-y-8">
                  <div className="glass-dark p-8 rounded-[32px] neon-border space-y-8">
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <User size={20} className="text-maroon-light" /> General Account Settings
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest ml-1">Display Name</label>
                          <input type="text" defaultValue="Alex Johnson" className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest ml-1">Email Address</label>
                          <input type="email" defaultValue="alex@example.com" className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                        </div>
                      </div>
                    </div>

                    <div className="pt-8 border-t border-white/5 space-y-6">
                      <h3 className="text-xl font-bold text-white flex items-center gap-2">
                        <Shield size={20} className="text-amber-500" /> Security Preferences
                      </h3>
                      <div className="space-y-4">
                        {[
                          { label: 'Two-Factor Authentication', desc: 'Add an extra layer of security to your account.', enabled: true },
                          { label: 'Login Alerts', desc: 'Get notified of new login attempts from unknown devices.', enabled: true },
                          { label: 'Biometric Login', desc: 'Use FaceID or Fingerprint for faster access.', enabled: false }
                        ].map((setting, i) => (
                          <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                            <div className="space-y-1">
                              <p className="font-bold text-white group-hover:text-maroon-light transition-colors">{setting.label}</p>
                              <p className="text-sm text-soft-gray/40">{setting.desc}</p>
                            </div>
                            <button 
                              className={cn(
                                "w-12 h-6 rounded-full transition-all relative",
                                setting.enabled ? "premium-gradient" : "bg-white/10"
                              )}
                            >
                              <motion.div 
                                animate={{ x: setting.enabled ? 28 : 4 }}
                                className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg" 
                              />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-8 border-t border-white/5 space-y-6">
                      <h3 className="text-xl font-bold text-rose-500 flex items-center gap-2">
                        <Zap size={20} /> Danger Zone
                      </h3>
                      <div className="p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 flex items-center justify-between">
                        <div>
                          <p className="font-bold text-white">Delete Account</p>
                          <p className="text-sm text-soft-gray/40">Permanently remove your account and all data.</p>
                        </div>
                        <button 
                          onClick={() => {
                            if(window.confirm('Are you absolutely sure you want to delete your account? This action cannot be undone.')) {
                              setIsLoggedIn(false);
                              addToast('Account deleted successfully.', 'error');
                            }
                          }}
                          className="px-6 py-3 rounded-xl bg-rose-500 text-white font-bold hover:bg-rose-600 transition-all shadow-lg shadow-rose-500/20"
                        >
                          Delete Account
                        </button>
                      </div>
                    </div>

                    <div className="pt-8 border-t border-white/5 flex justify-end gap-4">
                      <button className="px-8 py-4 rounded-2xl bg-white/5 text-white font-bold hover:bg-white/10 transition-all">Discard Changes</button>
                      <button 
                        onClick={() => addToast('Settings saved successfully!', 'success')}
                        className="px-8 py-4 rounded-2xl premium-gradient text-white font-bold shadow-xl shadow-maroon-light/20 hover:scale-105 transition-all ripple-effect"
                      >
                        Save Settings
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <RoomTransferModal 
        isOpen={showTransferModal} 
        onClose={() => setShowTransferModal(false)} 
        onSubmit={() => addToast('Room transfer request submitted successfully!', 'success')}
      />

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
