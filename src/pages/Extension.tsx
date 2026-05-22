import { motion } from 'framer-motion';
import { Puzzle, Shield, AlertTriangle, Eye, Lock, Bell, Zap, CheckCircle, Globe } from 'lucide-react';
import { GlassCard } from '../components/shared';

const features = [
  { icon: Eye, title: 'Real-time Monitoring', desc: 'Scans every webpage you visit in real-time for phishing indicators, malicious scripts, and credential harvesting forms.' },
  { icon: AlertTriangle, title: 'Instant Popup Warnings', desc: 'Shows immediate warning overlays when a dangerous website is detected, preventing accidental data entry.' },
  { icon: Lock, title: 'Credential Protection', desc: 'Detects login forms on fake websites and prevents auto-fill from exposing your saved passwords.' },
  { icon: Bell, title: 'Smart Notifications', desc: 'Background threat alerts for suspicious redirects, tracking scripts, and known malware domains.' },
  { icon: Shield, title: 'Auto-Block Mode', desc: 'Automatically blocks access to known phishing sites, scam pages, and malware distribution URLs.' },
  { icon: Zap, title: 'AI-Powered Analysis', desc: 'Uses the AntiGravity AI engine for instant URL scoring and threat classification directly in your browser.' },
];

const demoAlerts = [
  { type: 'BLOCKED', message: 'paypa1-secure.com — Credential harvesting page detected', color: 'red' },
  { type: 'WARNING', message: 'free-iphone.xyz — Suspicious prize scam detected', color: 'orange' },
  { type: 'SAFE', message: 'amazon.com — Verified legitimate website', color: 'green' },
  { type: 'BLOCKED', message: 'microsoft-support.tk — Fake tech support page', color: 'red' },
];

export default function Extension() {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
          <Puzzle className="text-neon-cyan" />
          BROWSER EXTENSION
        </h1>
        <p className="text-sm text-gray-500 font-mono mt-1">Real-time browser protection with AI-powered threat detection</p>
      </div>

      {/* Hero Card */}
      <GlassCard className="text-center py-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="inline-block mb-6 relative"
        >
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 border border-neon-cyan/20 flex items-center justify-center">
            <Globe className="w-12 h-12 text-neon-cyan" />
          </div>
          <motion.div
            className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-neon-green flex items-center justify-center"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Shield className="w-3 h-3 text-black" />
          </motion.div>
        </motion.div>
        <h2 className="font-orbitron text-xl md:text-2xl font-bold text-white mb-2">
          AntiGravity Shield <span className="text-neon-cyan">Extension</span>
        </h2>
        <p className="text-gray-400 max-w-lg mx-auto mb-6 text-sm">
          Protect yourself from phishing, scams, and malicious websites in real-time. 
          Our browser extension uses the same AI engine that powers the full platform.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-black font-orbitron font-bold text-xs
            hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all flex items-center gap-2">
            <Puzzle className="w-4 h-4" />
            ADD TO CHROME
          </button>
          <button className="px-6 py-2.5 rounded-xl border border-neon-cyan/30 text-neon-cyan font-orbitron font-bold text-xs
            hover:bg-neon-cyan/5 transition-all flex items-center gap-2">
            <Globe className="w-4 h-4" />
            FIREFOX VERSION
          </button>
        </div>
      </GlassCard>

      {/* Features */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
          >
            <GlassCard className="h-full">
              <f.icon className="w-8 h-8 text-neon-cyan mb-3" />
              <h3 className="font-orbitron text-sm font-bold text-white mb-2">{f.title}</h3>
              <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Demo Browser Window */}
      <GlassCard>
        <p className="text-xs font-mono uppercase tracking-wider text-gray-400 mb-4">Extension Demo — Live Alert Preview</p>
        <div className="rounded-xl overflow-hidden border border-white/10">
          {/* Browser Chrome */}
          <div className="bg-gray-900 px-4 py-3 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="flex-1 bg-gray-800 rounded-lg px-4 py-1.5 flex items-center gap-2">
              <Lock className="w-3 h-3 text-gray-500" />
              <span className="text-xs font-mono text-gray-400">https://example-banking.com</span>
            </div>
            <div className="flex items-center gap-2">
              <motion.div
                className="w-8 h-8 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center cursor-pointer"
                whileHover={{ scale: 1.1 }}
                animate={{ boxShadow: ['0 0 0px #00f0ff', '0 0 10px #00f0ff33', '0 0 0px #00f0ff'] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Shield className="w-4 h-4 text-neon-cyan" />
              </motion.div>
            </div>
          </div>

          {/* Extension Popup */}
          <div className="bg-cyber-dark p-6">
            <div className="max-w-sm mx-auto glass rounded-2xl p-5 neon-box">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-neon-cyan" />
                <div>
                  <p className="font-orbitron text-xs font-bold text-white">ANTIGRAVITY SHIELD</p>
                  <p className="text-[9px] font-mono text-neon-green">Protection Active</p>
                </div>
                <div className="ml-auto">
                  <motion.div
                    className="w-10 h-5 rounded-full bg-neon-green/20 border border-neon-green/30 flex items-center justify-end px-0.5"
                    animate={{ borderColor: ['rgba(57,255,20,0.3)', 'rgba(57,255,20,0.6)', 'rgba(57,255,20,0.3)'] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-4 h-4 rounded-full bg-neon-green" />
                  </motion.div>
                </div>
              </div>

              <div className="space-y-2">
                {demoAlerts.map((alert, i) => (
                  <motion.div
                    key={i}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 + i * 0.2 }}
                    className={`flex items-center gap-2 p-2 rounded-lg text-xs ${
                      alert.color === 'red' ? 'bg-red-500/10 border border-red-500/20' :
                      alert.color === 'orange' ? 'bg-orange-500/10 border border-orange-500/20' :
                      'bg-green-500/10 border border-green-500/20'
                    }`}
                  >
                    {alert.color === 'green' ? (
                      <CheckCircle className="w-3 h-3 text-green-400 flex-shrink-0" />
                    ) : (
                      <AlertTriangle className={`w-3 h-3 flex-shrink-0 ${alert.color === 'red' ? 'text-red-400' : 'text-orange-400'}`} />
                    )}
                    <div className="flex-1 min-w-0">
                      <span className={`font-mono text-[10px] font-bold ${
                        alert.color === 'red' ? 'text-red-400' : alert.color === 'orange' ? 'text-orange-400' : 'text-green-400'
                      }`}>{alert.type}</span>
                      <p className="text-[10px] text-gray-400 truncate">{alert.message}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                {[
                  { label: 'Scanned', value: '1,247' },
                  { label: 'Blocked', value: '23' },
                  { label: 'Safe', value: '1,224' },
                ].map(s => (
                  <div key={s.label} className="bg-black/20 rounded-lg p-2">
                    <p className="font-orbitron text-xs font-bold text-neon-cyan">{s.value}</p>
                    <p className="text-[9px] font-mono text-gray-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Extension Architecture */}
      <GlassCard neon="purple">
        <p className="text-xs font-mono uppercase tracking-wider text-neon-purple mb-4">Extension Architecture</p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[
            { title: 'Content Script', desc: 'Injects into web pages, monitors forms, detects credential fields', icon: '📄' },
            { title: 'Background Worker', desc: 'Runs AI analysis, manages WebSocket connection to threat API', icon: '⚡' },
            { title: 'Popup UI', desc: 'Shows real-time status, scan results, and threat alerts', icon: '🎨' },
            { title: 'Storage API', desc: 'Caches threat data, user preferences, and whitelist rules', icon: '💾' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-neon-purple/5 rounded-xl p-4 border border-neon-purple/10"
            >
              <span className="text-2xl mb-2 block">{item.icon}</span>
              <p className="text-xs font-bold text-white mb-1">{item.title}</p>
              <p className="text-[10px] text-gray-500">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
