import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, LayoutDashboard, Search, MessageSquareWarning, QrCode,
  Mic, Video, Globe, Puzzle, Brain, Menu, X, ChevronRight, Activity
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Command Center' },
  { path: '/scanner', icon: Search, label: 'URL Scanner' },
  { path: '/sms-email', icon: MessageSquareWarning, label: 'SMS / Email AI' },
  { path: '/qr', icon: QrCode, label: 'QR Shield' },
  { path: '/voice', icon: Mic, label: 'Voice Analysis' },
  { path: '/deepfake', icon: Video, label: 'Deepfake Detect' },
  { path: '/threat-intel', icon: Globe, label: 'Threat Intel' },
  { path: '/ai-engine', icon: Brain, label: 'AI Engine' },
  { path: '/extension', icon: Puzzle, label: 'Browser Extension' },
];

export default function Layout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  if (location.pathname === '/' || location.pathname === '/landing') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-cyber-black cyber-grid">
      {/* Top Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="lg:hidden text-neon-cyan p-2">
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
            <Link to="/" className="flex items-center gap-3">
              <div className="relative">
                <Shield className="w-8 h-8 text-neon-cyan" />
                <motion.div
                  className="absolute inset-0 rounded-full"
                  animate={{ boxShadow: ['0 0 10px #00f0ff33', '0 0 20px #00f0ff66', '0 0 10px #00f0ff33'] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div>
                <h1 className="font-orbitron text-sm font-bold text-white tracking-wider">
                  ANTI<span className="text-neon-cyan">GRAVITY</span>
                </h1>
                <p className="text-[10px] font-mono text-neon-cyan/60 -mt-1 tracking-widest">AI SHIELD</p>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono">
              <Activity className="w-3 h-3 text-neon-green" />
              <span className="text-neon-green">SYSTEM ONLINE</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono">
              <motion.div
                className="w-2 h-2 rounded-full bg-neon-cyan"
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
              <span className="text-neon-cyan/80">AI MODELS ACTIVE: 8</span>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full glass text-xs font-mono">
              <span className="text-neon-purple">v3.7.1</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar */}
      <aside className={`fixed top-16 left-0 bottom-0 w-64 glass-strong z-40 transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-4 space-y-1 overflow-y-auto h-full pb-20">
          <p className="text-[10px] font-mono uppercase tracking-widest text-neon-cyan/40 mb-3 px-3">Navigation</p>
          {navItems.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group
                  ${isActive
                    ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                <item.icon size={18} className={isActive ? 'text-neon-cyan' : 'text-gray-500 group-hover:text-neon-cyan/60'} />
                <span className="font-rajdhani">{item.label}</span>
                {isActive && <ChevronRight size={14} className="ml-auto text-neon-cyan" />}
              </Link>
            );
          })}

          <div className="mt-8 mx-3 p-4 rounded-xl bg-gradient-to-br from-neon-cyan/5 to-neon-purple/5 border border-neon-cyan/10">
            <p className="text-xs font-orbitron text-neon-cyan mb-1">AI STATUS</p>
            <div className="space-y-2 mt-3">
              {['BERT-Phish', 'CNN-Clone', 'Whisper-Guard'].map((m, i) => (
                <div key={m} className="flex items-center gap-2">
                  <motion.div
                    className="w-1.5 h-1.5 rounded-full bg-neon-green"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.3 }}
                  />
                  <span className="text-[10px] font-mono text-gray-400">{m}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="lg:ml-64 pt-16 min-h-screen">
        <div className="p-4 md:p-6 lg:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
