import React, { useState, useEffect, useRef } from 'react';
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
  Camera,
  MapPin,
  Check,
  CheckCheck,
  MoreHorizontal,
  Search as SearchIcon,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { io, Socket } from 'socket.io-client';
import EmojiPicker, { Theme as EmojiTheme } from 'emoji-picker-react';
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

const Skeleton = ({ className, ...props }: { className?: string; [key: string]: any }) => (
  <div className={cn("skeleton", className)} {...props} />
);

const FloatingParticles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            width: `${Math.random() * 4 + 2}px`,
            height: `${Math.random() * 4 + 2}px`,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 10}s`,
            animationDuration: `${Math.random() * 10 + 15}s`,
          }}
        />
      ))}
    </div>
  );
};

const NotificationPanel = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex justify-end">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        />
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="relative w-full max-w-md h-full glass-dark border-l border-white/5 shadow-2xl flex flex-col"
        >
          <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Bell size={20} className="text-maroon-light" /> Notifications
            </h3>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl text-soft-gray/40 transition-all">
              <X size={20} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto custom-scrollbar p-6 space-y-4">
            {NOTIFICATIONS.map((note, i) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "p-4 rounded-2xl border border-white/5 transition-all hover:bg-white/5 group relative overflow-hidden",
                  note.unread ? "bg-maroon-light/5 border-maroon-light/20" : "bg-white/5"
                )}
              >
                <div className="flex gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center shrink-0",
                    note.type === 'Payment' ? "bg-emerald-500/10 text-emerald-500" : "bg-maroon-light/10 text-maroon-light"
                  )}>
                    {note.type === 'Payment' ? <CreditCard size={20} /> : <Bell size={20} />}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-sm font-bold text-white">{note.title}</h4>
                      <span className="text-[10px] font-bold text-soft-gray/30 uppercase">{note.date}</span>
                    </div>
                    <p className="text-xs text-soft-gray/40 leading-relaxed">{note.message}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="p-6 border-t border-white/5 bg-white/5">
            <button className="w-full py-3 bg-maroon-light text-white rounded-xl font-bold shadow-lg shadow-maroon-light/20 hover:scale-[1.02] transition-all">
              Mark all as read
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

// --- Mock Data ---
const PROPERTIES = [
  { id: 'R101', number: '101A', type: 'Single Premium', floor: '1st Floor', status: 'Available', price: 1500 },
  { id: 'R102', number: '102B', type: 'Double Sharing', floor: '1st Floor', status: 'Occupied', price: 1200 },
  { id: 'R201', number: '201A', type: 'Single Premium', floor: '2nd Floor', status: 'Available', price: 1500 },
  { id: 'R202', number: '202C', type: 'Triple Sharing', floor: '2nd Floor', status: 'Maintenance', price: 900 },
  { id: 'R301', number: '301A', type: 'Single Premium', floor: '3rd Floor', status: 'Available', price: 1600 },
];

const INITIAL_TASKS = [
  { id: 1, text: 'Pay electricity bill', completed: false },
  { id: 2, text: 'Submit room transfer request', completed: true },
  { id: 3, text: 'Collect laundry', completed: false },
];

const AppTooltip = ({ children, content }: { children: React.ReactNode; content: string }) => (
  <div className="group relative flex items-center">
    {children}
    <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/90 text-white text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 border border-white/10">
      {content}
    </div>
  </div>
);

const DashboardCard = ({ icon: Icon, label, value, trend, color }: { icon: any; label: string; value: string; trend: string; color: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass-dark p-6 rounded-[32px] border border-white/5 hover:border-maroon-light/30 transition-all group"
  >
    <div className="flex justify-between items-start mb-4">
      <div className={cn("p-3 rounded-2xl bg-white/5", color)}>
        <Icon size={24} />
      </div>
      <span className={cn("text-xs font-bold", trend.startsWith('+') ? "text-emerald-500" : "text-rose-500")}>
        {trend}
      </span>
    </div>
    <p className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest mb-1">{label}</p>
    <h3 className="text-2xl font-bold text-white group-hover:text-maroon-light transition-colors">{value}</h3>
  </motion.div>
);

const EmptyState = ({ icon: Icon, title, message }: any) => (
  <div className="flex flex-col items-center justify-center p-12 text-center space-y-4 glass-dark rounded-[32px] border border-dashed border-white/10">
    <div className="p-4 rounded-full bg-white/5 text-soft-gray/20">
      <Icon size={48} />
    </div>
    <div>
      <h4 className="text-lg font-bold text-white">{title}</h4>
      <p className="text-sm text-soft-gray/40 max-w-xs mx-auto">{message}</p>
    </div>
  </div>
);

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

const NOTIFICATIONS = [
  { id: 1, title: 'Rent Payment Successful', message: 'Your rent for March 2024 has been processed successfully.', date: '2h ago', type: 'Payment', unread: true },
  { id: 2, title: 'Maintenance Request Update', message: 'The plumber has been assigned to your ticket #TK-4201.', date: '5h ago', type: 'Support', unread: true },
  { id: 3, title: 'New Message from Sarah', message: 'Hey, are we still meeting for the study session tonight?', date: '1d ago', type: 'Chat', unread: false },
  { id: 4, title: 'Electricity Bill Generated', message: 'Your utility bill for February is now available for review.', date: '2d ago', type: 'Payment', unread: false },
];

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
  { 
    id: 'S002', 
    name: 'Sarah Miller', 
    room: '101B', 
    status: 'Paid', 
    date: '2024-03-02', 
    email: 'sarah@example.com', 
    phone: '+1 234 567 891', 
    course: 'Business Admin',
    year: '2nd Year',
    guardian: 'Robert Miller', 
    emergency: '+1 987 654 322',
    interests: ['Travel', 'Music', 'Reading'],
    completion: 90
  },
  { 
    id: 'S003', 
    name: 'Michael Chen', 
    room: '202C', 
    status: 'Pending', 
    date: '2024-03-05', 
    email: 'michael@example.com', 
    phone: '+1 234 567 892', 
    course: 'Data Science',
    year: '1st Year',
    guardian: 'Li Chen', 
    emergency: '+1 987 654 323',
    interests: ['AI', 'Robotics', 'Basketball'],
    completion: 70
  },
  { 
    id: 'S004', 
    name: 'Emma Wilson', 
    room: '301A', 
    status: 'Paid', 
    date: '2024-03-04', 
    email: 'emma@example.com', 
    phone: '+1 234 567 893', 
    course: 'Psychology',
    year: '4th Year',
    guardian: 'David Wilson', 
    emergency: '+1 987 654 324',
    interests: ['Yoga', 'Art', 'Cooking'],
    completion: 95
  },
  { 
    id: 'S005', 
    name: 'James Brown', 
    room: '404B', 
    status: 'Overdue', 
    date: '2024-02-28', 
    email: 'james@example.com', 
    phone: '+1 234 567 894', 
    course: 'Economics',
    year: '2nd Year',
    guardian: 'Mary Brown', 
    emergency: '+1 987 654 325',
    interests: ['Finance', 'Stocks', 'Golf'],
    completion: 60
  }
];

const CONVERSATIONS = [
  { id: 'S001', name: 'Alex Johnson', lastMessage: 'Hey, did you check the room?', time: '10:30 AM', unread: 2, online: true, avatar: 'https://picsum.photos/seed/alex/40/40' },
  { id: 'S002', name: 'Sarah Miller', lastMessage: 'The wifi is finally fixed!', time: 'Yesterday', unread: 0, online: false, avatar: 'https://picsum.photos/seed/sarah/40/40' },
  { id: 'S003', name: 'Michael Chen', lastMessage: 'Are we meeting for dinner?', time: 'Monday', unread: 0, online: true, avatar: 'https://picsum.photos/seed/michael/40/40' },
  { id: 'S004', name: 'Emma Wilson', lastMessage: 'I sent the documents.', time: '2h ago', unread: 1, online: true, avatar: 'https://picsum.photos/seed/emma/40/40' },
  { id: 'admin', name: 'Hostel Warden', lastMessage: 'Please check the notice.', time: '5h ago', unread: 0, online: true, avatar: 'https://picsum.photos/seed/admin/40/40' },
];

const MESSAGES = [
  { id: '1', senderId: 'S002', text: 'Hey Alex! How is the new room?', time: '10:25 AM', isMe: false, status: 'read' },
  { id: '2', senderId: 'me', text: 'It is great! Much more spacious than the last one.', time: '10:26 AM', isMe: true, status: 'read' },
  { id: '3', senderId: 'S002', text: 'Awesome. Did you check the balcony view?', time: '10:28 AM', isMe: false, status: 'read' },
  { id: '4', senderId: 'me', text: 'Not yet, just finished unpacking. Will check now!', time: '10:30 AM', isMe: true, status: 'delivered' },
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
  { id: 'TKT-101', category: 'Plumbing', description: 'Leaking tap in bathroom', status: 'Resolved', staff: 'John Doe', date: '2024-02-15', priority: 'Low' },
  { id: 'TKT-102', category: 'Electrical', description: 'Fan not working', status: 'In Progress', staff: 'Jane Smith', date: '2024-03-01', priority: 'High' },
  { id: 'TKT-103', category: 'Internet', description: 'Wifi signal weak', status: 'Open', staff: 'Unassigned', date: '2024-03-04', priority: 'Medium' },
];

const RevenueAnalysis = () => {
  const [filter, setFilter] = useState('Last Month');
  const [data, setData] = useState(REVENUE_DATA);
  const [loading, setLoading] = useState(true);

  const filters = ['Today', 'Last Week', 'Last Month', 'Last Year'];

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const newData = REVENUE_DATA.map(item => ({
        ...item,
        revenue: Math.floor(item.revenue * (0.8 + Math.random() * 0.4))
      }));
      setData(newData);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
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
          {loading ? (
            <Skeleton className="w-full h-full rounded-2xl" />
          ) : (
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
                <Tooltip contentStyle={{ backgroundColor: '#111827', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }} itemStyle={{ fontSize: '12px', fontWeight: 'bold' }} />
                <Area type="monotone" dataKey="revenue" stroke="#A63A50" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
        
        <div className="space-y-6">
          {loading ? (
            <>
              <Skeleton className="h-24 rounded-2xl" />
              <Skeleton className="h-24 rounded-2xl" />
            </>
          ) : (
            <>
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
            </>
          )}
        </div>
      </div>
    </div>
  );
};

const RecentActivity = () => {
  const [loading, setLoading] = useState(true);
  const activities = [
    { icon: CreditCard, title: 'Payment Completed', user: 'Sarah Miller', time: '2 mins ago', status: 'Success', color: 'text-emerald-500' },
    { icon: MessageSquare, title: 'Complaint Raised', user: 'John Doe', time: '1 hour ago', status: 'Open', color: 'text-maroon-light' },
    { icon: Home, title: 'Room Transfer Request', user: 'Emma Wilson', time: '3 hours ago', status: 'Pending', color: 'text-primary-purple' },
    { icon: Bell, title: 'System Update', user: 'Admin', time: '5 hours ago', status: 'Info', color: 'text-blue-500' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="glass-dark p-8 rounded-[32px] neon-border h-full">
      <h3 className="text-xl font-bold text-white mb-6">Recent Activity</h3>
      <div className="space-y-4">
        {loading ? (
          [...Array(4)].map((_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)
        ) : (
          activities.map((act, i) => (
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
          ))
        )}
      </div>
    </div>
  );
};

const AvailableProperties = () => (
  <div className="glass-dark p-8 rounded-[32px] neon-border">
    <div className="flex items-center justify-between mb-8">
      <div>
        <h3 className="text-xl font-bold text-white">Available Properties</h3>
        <p className="text-sm text-soft-gray/40">Browse and manage room inventory</p>
      </div>
      <ArrowButton label="Add Room" variant="outline" />
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {PROPERTIES.map((prop) => (
        <motion.div
          key={prop.id}
          whileHover={{ y: -5 }}
          className="p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-maroon-light/30 transition-all group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-maroon-light/10 text-maroon-light">
              <Home size={24} />
            </div>
            <span className={cn(
              "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
              prop.status === 'Available' ? "bg-emerald-500/10 text-emerald-500" : 
              prop.status === 'Occupied' ? "bg-blue-500/10 text-blue-500" : "bg-amber-500/10 text-amber-500"
            )}>
              {prop.status}
            </span>
          </div>
          <h4 className="text-lg font-bold text-white mb-1">Room {prop.number}</h4>
          <p className="text-xs text-soft-gray/40 mb-4">{prop.type} • {prop.floor}</p>
          <div className="flex items-center justify-between pt-4 border-t border-white/5">
            <span className="text-lg font-black text-white">${prop.price}<span className="text-[10px] text-soft-gray/40 font-bold">/mo</span></span>
            <button className="text-xs font-bold text-maroon-light hover:text-white transition-colors flex items-center gap-1 group">
              View Details <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
);

const StudentManagement = () => {
  const [search, setSearch] = useState('');
  const filteredStudents = STUDENTS.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.room.toLowerCase().includes(search.toLowerCase()) ||
    s.status.toLowerCase().includes(search.toLowerCase()) ||
    s.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="glass-dark p-8 rounded-[32px] neon-border">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h3 className="text-xl font-bold text-white">Student Management</h3>
          <p className="text-sm text-soft-gray/40">Manage resident profiles and status</p>
        </div>
        <div className="relative max-w-md w-full">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-soft-gray/40" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, room, status or course..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" 
          />
        </div>
      </div>
      
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5">
              <th className="px-6 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Student</th>
              <th className="px-6 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Room</th>
              <th className="px-6 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Status</th>
              <th className="px-6 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Course</th>
              <th className="px-6 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest text-right">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents.map((student) => (
              <tr key={student.id} className="border-b border-white/5 hover:bg-white/5 transition-all group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={`https://picsum.photos/seed/${student.id}/40/40`} className="w-10 h-10 rounded-xl border border-white/10" alt="" referrerPolicy="no-referrer" />
                    <div>
                      <p className="font-bold text-white">{student.name}</p>
                      <p className="text-[10px] text-soft-gray/40 uppercase font-bold">{student.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 font-bold text-white">{student.room}</td>
                <td className="px-6 py-4">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                    student.status === 'Paid' ? "bg-emerald-500/10 text-emerald-500" : 
                    student.status === 'Overdue' ? "bg-rose-500/10 text-rose-500" : "bg-amber-500/10 text-amber-500"
                  )}>
                    {student.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-soft-gray/60">{student.course}</td>
                <td className="px-6 py-4 text-right">
                  <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold text-white hover:bg-maroon-light hover:border-maroon-light transition-all">
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const MessagingTab = ({ userRole }: { userRole: string }) => {
  const [socket, setSocket] = useState<Socket | null>(null);
  const [messages, setMessages] = useState<any[]>(MESSAGES);
  const [conversations, setConversations] = useState(CONVERSATIONS);
  const [activeChat, setActiveChat] = useState(CONVERSATIONS[0]);
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [typingUsers, setTypingUsers] = useState<Set<string>>(new Set());
  const [onlineUsers, setOnlineUsers] = useState<Set<string>>(new Set());
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [uploading, setUploading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const currentUser = {
    id: userRole === 'Admin' ? 'admin' : 'S001',
    name: userRole === 'Admin' ? 'Hostel Warden' : 'Alex Johnson',
    avatar: userRole === 'Admin' ? 'https://picsum.photos/seed/admin/40/40' : 'https://picsum.photos/seed/alex/40/40'
  };

  useEffect(() => {
    const newSocket = io(window.location.origin);
    setSocket(newSocket);

    newSocket.emit('join', currentUser);

    newSocket.on('message', (msg) => {
      setMessages(prev => [...prev, msg]);
      // Update last message in conversations
      setConversations(prev => prev.map(conv => 
        conv.id === msg.senderId || conv.id === msg.receiverId 
          ? { ...conv, lastMessage: msg.text, time: 'Just now' } 
          : conv
      ));
    });

    newSocket.on('userStatus', ({ userId, status }) => {
      setOnlineUsers(prev => {
        const next = new Set(prev);
        if (status === 'online') next.add(userId);
        else next.delete(userId);
        return next;
      });
    });

    newSocket.on('onlineUsers', (users) => {
      setOnlineUsers(new Set(users));
    });

    newSocket.on('userTyping', ({ userId, typing }) => {
      setTypingUsers(prev => {
        const next = new Set(prev);
        if (typing) next.add(userId);
        else next.delete(userId);
        return next;
      });
    });

    newSocket.on('messageStatus', ({ id, status }) => {
      setMessages(prev => prev.map(m => m.id === id ? { ...m, status } : m));
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text?: string, type: 'text' | 'image' | 'location' | 'voice' = 'text') => {
    const content = text || messageInput;
    if (!content.trim() && type === 'text') return;

    const msg = {
      senderId: currentUser.id,
      receiverId: activeChat.id,
      text: content,
      type,
      isMe: true,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    socket?.emit('sendMessage', msg);
    setMessageInput('');
    setShowEmojiPicker(false);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      handleSend(data.url, 'image');
    } catch (err) {
      console.error('Upload failed', err);
    } finally {
      setUploading(false);
    }
  };

  const handleLocationShare = () => {
    handleSend('Shared a location', 'location');
  };

  const handleVoiceRecord = () => {
    handleSend('Voice message (0:05)', 'voice');
  };

  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessageInput(e.target.value);
    if (!isTyping) {
      setIsTyping(true);
      socket?.emit('typing', { userId: currentUser.id, typing: true });
      setTimeout(() => {
        setIsTyping(false);
        socket?.emit('typing', { userId: currentUser.id, typing: false });
      }, 2000);
    }
  };

  const filteredConversations = conversations.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="h-[calc(100vh-200px)] flex glass-dark rounded-[32px] overflow-hidden neon-border">
      {/* Chat Sidebar */}
      <div className="w-80 border-r border-white/5 flex flex-col bg-dark-bg/20">
        <div className="p-6 border-b border-white/5">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Messages</h3>
            <div className="flex gap-2">
              <button className="p-2 hover:bg-white/5 rounded-lg text-soft-gray/40"><Plus size={18} /></button>
              <button className="p-2 hover:bg-white/5 rounded-lg text-soft-gray/40"><MoreVertical size={18} /></button>
            </div>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-soft-gray/40" size={16} />
            <input 
              type="text" 
              placeholder="Search chats..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light text-sm text-white transition-all" 
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
          {filteredConversations.map((chat) => (
            <div 
              key={chat.id} 
              onClick={() => setActiveChat(chat)}
              className={cn(
                "flex items-center gap-4 p-3 rounded-2xl transition-all cursor-pointer group relative",
                activeChat.id === chat.id ? "bg-maroon-light/20 border border-maroon-light/20" : "hover:bg-white/5 border border-transparent"
              )}
            >
              <div className="relative">
                <img src={chat.avatar} className="w-12 h-12 rounded-xl border border-white/10 object-cover" referrerPolicy="no-referrer" alt="avatar" />
                {onlineUsers.has(chat.id) && (
                  <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-dark-bg shadow-lg" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <p className="font-bold text-white text-sm truncate">{chat.name}</p>
                  <span className="text-[10px] text-soft-gray/40 font-bold">{chat.time}</span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-soft-gray/40 truncate flex-1 pr-2">
                    {typingUsers.has(chat.id) ? (
                      <span className="text-emerald-500 font-bold animate-pulse">typing...</span>
                    ) : chat.lastMessage}
                  </p>
                  {chat.unread > 0 && (
                    <div className="w-5 h-5 bg-maroon-light rounded-full flex items-center justify-center shadow-lg shadow-maroon-light/20">
                      <span className="text-[10px] font-bold text-white">{chat.unread}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Main Area */}
      <div className="flex-1 flex flex-col bg-white/[0.01] relative">
        {/* Chat Header */}
        <div className="p-6 border-b border-white/5 flex items-center justify-between bg-dark-bg/40 backdrop-blur-xl z-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img src={activeChat.avatar} className="w-12 h-12 rounded-xl border border-white/10 object-cover" referrerPolicy="no-referrer" alt="avatar" />
              {onlineUsers.has(activeChat.id) && (
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 rounded-full border-2 border-dark-bg" />
              )}
            </div>
            <div>
              <p className="font-bold text-white text-lg">{activeChat.name}</p>
              <div className="flex items-center gap-2">
                {typingUsers.has(activeChat.id) ? (
                  <p className="text-xs text-emerald-500 font-bold animate-pulse">typing...</p>
                ) : (
                  <p className={cn("text-xs font-bold", onlineUsers.has(activeChat.id) ? "text-emerald-500" : "text-soft-gray/40")}>
                    {onlineUsers.has(activeChat.id) ? 'Online' : 'Offline'}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <AppTooltip content="Voice Call">
              <button className="p-2.5 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-all hover:text-white"><Phone size={20} /></button>
            </AppTooltip>
            <AppTooltip content="Video Call">
              <button className="p-2.5 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-all hover:text-white"><Video size={20} /></button>
            </AppTooltip>
            <div className="w-[1px] h-6 bg-white/5 mx-1" />
            <AppTooltip content="Search Messages">
              <button className="p-2.5 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-all hover:text-white"><Search size={20} /></button>
            </AppTooltip>
            <button className="p-2.5 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-all hover:text-white"><MoreVertical size={20} /></button>
          </div>
        </div>

        {/* Messages List */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-6 custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed opacity-90">
          <div className="flex justify-center sticky top-0 z-10">
            <span className="px-4 py-1.5 rounded-full bg-dark-bg/80 backdrop-blur-md border border-white/5 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest shadow-xl">Today</span>
          </div>
          
          {messages.filter(m => m.senderId === activeChat.id || m.receiverId === activeChat.id).map((msg, i) => (
            <motion.div 
              key={msg.id || i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex items-end gap-3 max-w-[75%]",
                msg.isMe ? "ml-auto flex-row-reverse" : ""
              )}
            >
              {!msg.isMe && (
                <img src={activeChat.avatar} className="w-8 h-8 rounded-lg border border-white/10" referrerPolicy="no-referrer" alt="avatar" />
              )}
              <div className="flex flex-col gap-1">
                <div className={cn(
                  "p-4 rounded-2xl shadow-xl relative group",
                  msg.isMe ? "premium-gradient text-white rounded-br-none" : "bg-white/5 border border-white/5 text-white rounded-bl-none"
                )}>
                  {msg.type === 'image' ? (
                    <div className="space-y-2">
                      <img src={msg.text} className="max-w-xs rounded-lg border border-white/10" alt="shared" />
                    </div>
                  ) : msg.type === 'location' ? (
                    <div className="flex items-center gap-3 p-2 bg-black/20 rounded-xl border border-white/5">
                      <div className="p-2 bg-emerald-500/20 text-emerald-500 rounded-lg">
                        <MapPin size={20} />
                      </div>
                      <div className="text-xs">
                        <p className="font-bold">Shared Location</p>
                        <p className="text-[10px] opacity-60">Click to view map</p>
                      </div>
                    </div>
                  ) : msg.type === 'voice' ? (
                    <div className="flex items-center gap-3 min-w-[200px]">
                      <button className="p-2 bg-white/10 rounded-full"><Zap size={16} fill="white" /></button>
                      <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
                        <div className="w-1/2 h-full bg-white rounded-full" />
                      </div>
                      <span className="text-[10px] font-bold">0:05</span>
                    </div>
                  ) : (
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  )}
                  
                  <div className={cn(
                    "flex items-center gap-1 mt-1 justify-end",
                    msg.isMe ? "text-white/60" : "text-soft-gray/40"
                  )}>
                    <span className="text-[9px] font-bold uppercase">{msg.time}</span>
                    {msg.isMe && (
                      <span>
                        {msg.status === 'read' ? <CheckCheck size={12} className="text-emerald-400" /> : 
                         msg.status === 'delivered' ? <CheckCheck size={12} /> : <Check size={12} />}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chat Input */}
        <div className="p-6 border-t border-white/5 bg-dark-bg/40 backdrop-blur-xl relative">
          {showEmojiPicker && (
            <div className="absolute bottom-full left-6 mb-4 z-50">
              <EmojiPicker 
                theme={EmojiTheme.DARK} 
                onEmojiClick={(emojiData) => setMessageInput(prev => prev + emojiData.emoji)}
              />
            </div>
          )}
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <AppTooltip content="Emojis">
                <button 
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                  className={cn("p-2.5 rounded-xl transition-all", showEmojiPicker ? "bg-maroon-light text-white" : "hover:bg-white/5 text-soft-gray/40")}
                >
                  <Smile size={22} />
                </button>
              </AppTooltip>
              <AppTooltip content="Attach File">
                <label className="p-2.5 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-all cursor-pointer hover:text-white">
                  <Paperclip size={22} />
                  <input type="file" className="hidden" onChange={handleFileUpload} />
                </label>
              </AppTooltip>
              <AppTooltip content="Share Location">
                <button onClick={handleLocationShare} className="p-2.5 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-all hover:text-white">
                  <MapPin size={22} />
                </button>
              </AppTooltip>
            </div>

            <div className="flex-1 relative">
              <input 
                type="text" 
                placeholder={uploading ? "Uploading file..." : "Type your message..."}
                value={messageInput}
                onChange={handleTyping}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                disabled={uploading}
                className="w-full pl-6 pr-14 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all placeholder:text-soft-gray/20" 
              />
              <button 
                onClick={() => handleSend()}
                disabled={!messageInput.trim() || uploading}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-maroon-light text-white rounded-xl shadow-lg shadow-maroon-light/20 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:hover:scale-100"
              >
                <Send size={20} />
              </button>
            </div>

            <AppTooltip content="Voice Message">
              <button onClick={handleVoiceRecord} className="p-3 bg-white/5 hover:bg-white/10 rounded-2xl text-soft-gray/40 transition-all hover:text-white">
                <Mic size={22} />
              </button>
            </AppTooltip>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ResidentDashboard = ({ currentUser }: any) => (
  <div className="space-y-8">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <div className="glass-dark p-8 rounded-[32px] neon-border">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-bold text-white">Room Details</h3>
            <span className="px-4 py-1 bg-emerald-500/10 text-emerald-500 rounded-full text-[10px] font-bold border border-emerald-500/20 uppercase tracking-widest">Active Lease</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div>
              <p className="text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest mb-2">Room Number</p>
              <p className="text-2xl font-black text-white">101A</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest mb-2">Room Type</p>
              <p className="text-sm font-bold text-white">Premium Single</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest mb-2">Floor</p>
              <p className="text-sm font-bold text-white">1st Floor</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest mb-2">Monthly Rent</p>
              <p className="text-sm font-bold text-white">$1,200</p>
            </div>
          </div>
        </div>

        <div className="glass-dark p-8 rounded-[32px] neon-border">
          <h3 className="text-xl font-bold text-white mb-6">Payment History</h3>
          <div className="space-y-4">
            {INVOICES.map((inv) => (
              <div key={inv.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-500">
                    <CreditCard size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-white">{inv.id}</p>
                    <p className="text-xs text-soft-gray/40">{inv.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-white">${inv.amount}</p>
                  <span className={cn(
                    "text-[10px] font-bold uppercase tracking-widest",
                    inv.status === 'Paid' ? "text-emerald-500" : "text-amber-500"
                  )}>{inv.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-8">
        <div className="glass-dark p-8 rounded-[32px] neon-border">
          <h3 className="text-xl font-bold text-white mb-6">Support Tickets</h3>
          <div className="space-y-4">
            {COMPLAINTS.length === 0 ? (
              <EmptyState icon={ShieldAlert} title="No Tickets" message="You don't have any open support tickets." />
            ) : (
              COMPLAINTS.map((ticket) => (
                <div key={ticket.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">{ticket.id}</span>
                    <span className={cn(
                      "px-2 py-0.5 rounded-full text-[8px] font-bold uppercase tracking-widest",
                      ticket.status === 'Resolved' ? "bg-emerald-500/10 text-emerald-500" : "bg-amber-500/10 text-amber-500"
                    )}>{ticket.status}</span>
                  </div>
                  <p className="text-sm font-bold text-white mb-1">{ticket.category}</p>
                  <p className="text-xs text-soft-gray/40 truncate">{ticket.description}</p>
                </div>
              ))
            )}
          </div>
          <button className="w-full mt-6 py-3 rounded-xl border border-white/10 text-white text-xs font-bold hover:bg-white/5 transition-all">
            Create New Ticket
          </button>
        </div>
      </div>
    </div>
  </div>
);

const TaskManagement = () => {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: newTask, completed: false }]);
    setNewTask('');
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="glass-dark p-8 rounded-[32px] neon-border">
      <h3 className="text-xl font-bold text-white mb-6">Personal Tasks</h3>
      <div className="flex gap-3 mb-6">
        <input 
          type="text" 
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
          placeholder="Add a new task..." 
          className="flex-1 px-4 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white text-sm"
        />
        <button onClick={addTask} className="p-3 premium-gradient rounded-xl text-white shadow-lg shadow-maroon-light/20">
          <Plus size={20} />
        </button>
      </div>
      <div className="space-y-3">
        {tasks.length === 0 ? (
          <EmptyState icon={CheckCircle2} title="All Done!" message="You have no pending tasks." />
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 group">
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => toggleTask(task.id)}
                  className={cn(
                    "w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all",
                    task.completed ? "bg-emerald-500 border-emerald-500 text-white" : "border-white/10 hover:border-maroon-light"
                  )}
                >
                  {task.completed && <Check size={14} />}
                </button>
                <span className={cn("text-sm font-medium transition-all", task.completed ? "text-soft-gray/30 line-through" : "text-white")}>
                  {task.text}
                </span>
              </div>
              <button onClick={() => deleteTask(task.id)} className="p-2 text-soft-gray/20 hover:text-rose-500 opacity-0 group-hover:opacity-100 transition-all">
                <X size={16} />
              </button>
            </div>
          ))
        )}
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
      <FloatingParticles />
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
  <motion.button
    whileHover={{ x: 4 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={cn(
      "flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 w-full group relative overflow-hidden ripple-effect",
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
  </motion.button>
);

// --- Main Application ---

const InvoiceModal = ({ isOpen, onClose, invoice }: any) => {
  if (!isOpen || !invoice) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl glass-dark rounded-[32px] overflow-hidden neon-border"
        >
          <div className="p-8 border-b border-white/5 flex justify-between items-center bg-white/5">
            <div>
              <h3 className="text-2xl font-black text-white">Invoice <span className="premium-gradient-text">{invoice.id}</span></h3>
              <p className="text-xs text-soft-gray/40 font-bold uppercase tracking-widest mt-1">Generated on {invoice.date}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full text-soft-gray/40 transition-all">
              <X size={24} />
            </button>
          </div>

          <div className="p-10 space-y-10 max-h-[70vh] overflow-y-auto custom-scrollbar">
            <div className="grid grid-cols-2 gap-10">
              <div>
                <p className="text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest mb-3">From</p>
                <div className="space-y-1">
                  <p className="font-bold text-white">SAMS Management</p>
                  <p className="text-sm text-soft-gray/60">123 University Ave</p>
                  <p className="text-sm text-soft-gray/60">Tech City, TC 54321</p>
                  <p className="text-sm text-soft-gray/60">billing@sams.edu</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest mb-3">To</p>
                <div className="space-y-1">
                  <p className="font-bold text-white">Alex Johnson</p>
                  <p className="text-sm text-soft-gray/60">Room 101A, Premium Wing</p>
                  <p className="text-sm text-soft-gray/60">Student ID: S001</p>
                  <p className="text-sm text-soft-gray/60">alex@example.com</p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-white/5 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-white/5">
                  <tr>
                    <th className="px-6 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest">Description</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-soft-gray/40 uppercase tracking-widest text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  <tr>
                    <td className="px-6 py-4">
                      <p className="font-bold text-white text-sm">Monthly Accommodation Fee</p>
                      <p className="text-xs text-soft-gray/40">March 2024 - Premium Single Room</p>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-white text-sm">$1,000.00</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">
                      <p className="font-bold text-white text-sm">Utility Charges</p>
                      <p className="text-xs text-soft-gray/40">Electricity & Water usage</p>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-white text-sm">$150.00</td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4">
                      <p className="font-bold text-white text-sm">Maintenance Fee</p>
                      <p className="text-xs text-soft-gray/40">Standard monthly maintenance</p>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-white text-sm">$50.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex justify-end">
              <div className="w-64 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-soft-gray/40">Subtotal</span>
                  <span className="text-white font-bold">$1,200.00</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-soft-gray/40">Tax (0%)</span>
                  <span className="text-white font-bold">$0.00</span>
                </div>
                <div className="h-[1px] bg-white/5" />
                <div className="flex justify-between text-lg">
                  <span className="font-bold text-white">Total</span>
                  <span className="font-black premium-gradient-text">$1,200.00</span>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-emerald-500/5 border border-emerald-500/10 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Payment Status: {invoice.status}</p>
                <p className="text-xs text-soft-gray/40">Transaction ID: TXN-90218374</p>
              </div>
            </div>
          </div>

          <div className="p-8 border-t border-white/5 bg-white/5 flex gap-4">
            <button 
              onClick={() => window.print()}
              className="flex-1 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-3"
            >
              <Download size={20} />
              Download PDF
            </button>
            <button className="flex-1 py-4 premium-gradient text-white rounded-2xl font-bold shadow-xl shadow-maroon-light/20 hover:scale-105 transition-all">
              Print Invoice
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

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
  const [userRole, setUserRole] = useState<'Admin' | 'Resident'>('Resident');
  const [darkMode, setDarkMode] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeTab, setActiveTab] = useState('Dashboard');
  const [activeSettingsTab, setActiveSettingsTab] = useState('account');
  const [loading, setLoading] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);
  const [isPageLoading, setIsPageLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsPageLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);
  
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

  const [toasts, setToasts] = useState<any[]>([]);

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
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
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
      <FloatingParticles />
      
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
          <SidebarItem icon={LayoutDashboard} label={userRole === 'Admin' ? 'Admin Dashboard' : 'Resident Portal'} active={activeTab === 'Dashboard'} onClick={() => setActiveTab('Dashboard')} collapsed={sidebarCollapsed} />
          {userRole === 'Admin' && <SidebarItem icon={Users} label="Students" active={activeTab === 'Students'} onClick={() => setActiveTab('Students')} collapsed={sidebarCollapsed} />}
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
              <AppTooltip content="Toggle Role (Demo)">
                <button 
                  onClick={() => setUserRole(userRole === 'Admin' ? 'Resident' : 'Admin')}
                  className="px-3 py-1.5 rounded-lg bg-maroon-light/10 text-maroon-light text-[10px] font-bold uppercase tracking-widest border border-maroon-light/20 hover:bg-maroon-light hover:text-white transition-all"
                >
                  {userRole} Mode
                </button>
              </AppTooltip>
              <AppTooltip content={darkMode ? "Light Mode" : "Dark Mode"}>
                <button onClick={() => setDarkMode(!darkMode)} className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-colors hover:scale-110 active:scale-95">
                  {darkMode ? <Sun size={20} /> : <Moon size={20} />}
                </button>
              </AppTooltip>
              <div className="relative">
                <AppTooltip content="Notifications">
                  <button onClick={() => setShowNotificationPanel(true)} className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-colors relative hover:scale-110 active:scale-95">
                    <Bell size={20} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-maroon-light rounded-full border-2 border-dark-bg animate-ping" />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-maroon-light rounded-full border-2 border-dark-bg" />
                  </button>
                </AppTooltip>
              </div>
              <AppTooltip content="Settings">
                <button onClick={() => setActiveTab('Settings')} className="p-2 hover:bg-white/5 rounded-xl text-soft-gray/40 transition-colors hover:scale-110 active:scale-95">
                  <Settings size={20} />
                </button>
              </AppTooltip>
              <div className="h-8 w-[1px] bg-white/5 mx-2" />
              <div className="flex items-center gap-3 pl-2">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-white">{userRole === 'Admin' ? 'Admin User' : 'Alex Johnson'}</p>
                  <p className="text-[10px] text-soft-gray/40 uppercase font-bold">{userRole === 'Admin' ? 'System Administrator' : 'Premium Resident'}</p>
                </div>
                <img src={userRole === 'Admin' ? "https://picsum.photos/seed/admin/40/40" : "https://picsum.photos/seed/alex/40/40"} className="w-10 h-10 rounded-xl border border-white/10" referrerPolicy="no-referrer" alt="avatar" />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto relative min-h-screen">
          {isPageLoading ? (
            <div className="space-y-8">
              <div className="flex justify-between items-center">
                <div className="space-y-2">
                  <Skeleton className="w-64 h-10" />
                  <Skeleton className="w-48 h-4" />
                </div>
                <div className="flex gap-3">
                  <Skeleton className="w-32 h-12 rounded-2xl" />
                  <Skeleton className="w-32 h-12 rounded-2xl" />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[...Array(4)].map((_, i) => (
                  <Skeleton key={i} className="h-32 rounded-[32px]" />
                ))}
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <Skeleton className="lg:col-span-2 h-[400px] rounded-[32px]" />
                <Skeleton className="h-[400px] rounded-[32px]" />
              </div>
            </div>
          ) : (
            <>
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
            userRole === 'Admin' ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h2 className="text-4xl font-black text-white tracking-tighter">Admin <span className="premium-gradient-text">Dashboard</span></h2>
                    <p className="text-soft-gray/40 font-medium mt-1">System overview and management</p>
                  </div>
                  <div className="flex gap-3">
                    <ArrowButton label="Export Data" variant="outline" />
                    <ArrowButton label="System Settings" variant="maroon" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <DashboardCard icon={Users} label="Total Students" value="420" trend="+5.2%" color="maroon" />
                  <DashboardCard icon={Home} label="Occupancy Rate" value="92%" trend="+2.1%" color="purple" />
                  <DashboardCard icon={CreditCard} label="Revenue" value="$42.8k" trend="+12.5%" color="maroon" />
                  <DashboardCard icon={ShieldCheck} label="Active Tickets" value="12" trend="-4" color="purple" />
                </div>

                <RevenueAnalysis />
                
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-8">
                    <AvailableProperties />
                    <StudentManagement />
                  </div>
                  <div>
                    <RecentActivity />
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <h2 className="text-4xl font-black text-white tracking-tighter">Resident <span className="premium-gradient-text">Portal</span></h2>
                    <p className="text-soft-gray/40 font-medium mt-1">Welcome back, Alex Johnson</p>
                  </div>
                  <div className="flex gap-3">
                    <ArrowButton label="Pay Rent" variant="maroon" />
                    <ArrowButton label="Support" variant="outline" />
                  </div>
                </div>
                <ResidentDashboard />
              </motion.div>
            )
          )}

          {activeTab === 'Students' && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <StudentManagement />
            </motion.div>
          )}

          {activeTab === 'Rooms' && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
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
                          <button 
                            onClick={() => {
                              setSelectedInvoice({ id: '#INV-004', amount: 1200, status: 'Pending', date: 'April 01, 2024' });
                              setShowInvoiceModal(true);
                            }}
                            className="flex-1 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-3"
                          >
                            <FileText size={20} />
                            View Invoice
                          </button>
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
                                <button 
                                  onClick={() => {
                                    setSelectedInvoice(inv);
                                    setShowInvoiceModal(true);
                                  }}
                                  className="p-2 text-soft-gray/40 hover:text-maroon-light transition-colors"
                                >
                                  <Eye size={18} />
                                </button>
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

              {COMPLAINTS.length === 0 ? (
                <EmptyState icon={ShieldAlert} title="No Tickets" message="You don't have any open support tickets. Everything looks good!" />
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-4">
                    {COMPLAINTS.map((tkt, i) => (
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
                            <h4 className="text-lg font-bold text-white group-hover:text-maroon-light transition-colors">{tkt.category}</h4>
                            <p className="text-sm text-soft-gray/40 truncate max-w-md">{tkt.description}</p>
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
              )}
            </motion.div>
          )}

          {activeTab === 'Messages' && (
            <MessagingTab userRole={userRole} />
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
                  <TaskManagement />
                  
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
                    { id: 'billing', label: 'Billing', icon: CreditCard },
                    { id: 'theme', label: 'Appearance', icon: Zap },
                    { id: 'security', label: 'Security', icon: Shield }
                  ].map((item) => (
                    <button 
                      key={item.id}
                      onClick={() => setActiveSettingsTab(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all",
                        activeSettingsTab === item.id ? "bg-maroon-light text-white shadow-lg shadow-maroon-light/20" : "text-soft-gray/40 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>

                <div className="lg:col-span-3 space-y-8">
                  <div className="glass-dark p-8 rounded-[32px] neon-border space-y-8">
                    {activeSettingsTab === 'account' && (
                      <div className="space-y-8">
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
                            <Phone size={20} className="text-maroon-light" /> Contact Details
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest ml-1">Phone Number</label>
                              <input type="text" defaultValue="+1 234 567 890" className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                            </div>
                            <div className="space-y-2">
                              <label className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest ml-1">Secondary Email</label>
                              <input type="email" placeholder="Optional" className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeSettingsTab === 'notifications' && (
                      <div className="space-y-8">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                          <Bell size={20} className="text-maroon-light" /> Notification Preferences
                        </h3>
                        <div className="space-y-4">
                          {[
                            { label: 'Push Notifications', desc: 'Receive alerts on your device.', key: 'receive' },
                            { label: 'Email Notifications', desc: 'Get updates via email.', key: 'email' },
                            { label: 'Message Alerts', desc: 'Notify when you get a chat.', key: 'messages' },
                            { label: 'Sound Effects', desc: 'Play sounds for new alerts.', key: 'sound' },
                          ].map((setting, i) => (
                            <div key={i} className="flex items-center justify-between p-6 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                              <div className="space-y-1">
                                <p className="font-bold text-white group-hover:text-maroon-light transition-colors">{setting.label}</p>
                                <p className="text-sm text-soft-gray/40">{setting.desc}</p>
                              </div>
                              <button 
                                onClick={() => setNotifSettings({...notifSettings, [setting.key]: !notifSettings[setting.key as keyof typeof notifSettings]})}
                                className={cn(
                                  "w-12 h-6 rounded-full transition-all relative",
                                  notifSettings[setting.key as keyof typeof notifSettings] ? "premium-gradient" : "bg-white/10"
                                )}
                              >
                                <motion.div 
                                  animate={{ x: notifSettings[setting.key as keyof typeof notifSettings] ? 28 : 4 }}
                                  className="absolute top-1 w-4 h-4 bg-white rounded-full shadow-lg" 
                                />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeSettingsTab === 'billing' && (
                      <div className="space-y-8">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                          <CreditCard size={20} className="text-maroon-light" /> Billing Information
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest ml-1">Tax ID / VAT Number</label>
                            <input type="text" defaultValue="TAX-9021-8374" className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest ml-1">Billing Currency</label>
                            <select className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all appearance-none">
                              <option value="USD">USD ($)</option>
                              <option value="INR">INR (₹)</option>
                              <option value="EUR">EUR (€)</option>
                            </select>
                          </div>
                          <div className="md:col-span-2 space-y-2">
                            <label className="text-xs font-bold text-soft-gray/40 uppercase tracking-widest ml-1">Billing Address</label>
                            <textarea rows={3} defaultValue="123 University Ave, Tech City, TC 54321" className="w-full px-4 py-4 rounded-2xl bg-white/5 border border-white/5 outline-none focus:ring-2 focus:ring-maroon-light/50 text-white transition-all resize-none" />
                          </div>
                        </div>
                      </div>
                    )}

                    {activeSettingsTab === 'theme' && (
                      <div className="space-y-8">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                          <Zap size={20} className="text-maroon-light" /> Appearance & Theme
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {[
                            { id: 'light', label: 'Light Mode', icon: Sun },
                            { id: 'dark', label: 'Dark Mode', icon: Moon },
                            { id: 'system', label: 'System Default', icon: Monitor },
                          ].map((t) => (
                            <button 
                              key={t.id}
                              onClick={() => setDarkMode(t.id === 'dark')}
                              className={cn(
                                "p-6 rounded-[32px] border transition-all flex flex-col items-center gap-4",
                                (t.id === 'dark' && darkMode) || (t.id === 'light' && !darkMode) 
                                  ? "bg-maroon-light/10 border-maroon-light text-white" 
                                  : "bg-white/5 border-white/5 text-soft-gray/40 hover:bg-white/10"
                              )}
                            >
                              <t.icon size={32} />
                              <span className="font-bold">{t.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {activeSettingsTab === 'security' && (
                      <div className="space-y-8">
                        <div className="space-y-6">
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
                      </div>
                    )}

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
            </>
          )}
        </div>
      </main>

      <NotificationPanel 
        isOpen={showNotificationPanel} 
        onClose={() => setShowNotificationPanel(false)} 
      />

      <InvoiceModal 
        isOpen={showInvoiceModal} 
        onClose={() => setShowInvoiceModal(false)} 
        invoice={selectedInvoice}
      />

      <RoomTransferModal 
        isOpen={showTransferModal} 
        onClose={() => setShowTransferModal(false)} 
        onSubmit={() => addToast('Room transfer request submitted successfully!', 'success')}
      />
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
