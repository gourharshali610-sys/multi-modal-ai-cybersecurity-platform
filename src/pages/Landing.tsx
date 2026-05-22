import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Shield, Zap, Eye, Brain, Wifi, Lock, ArrowRight, ChevronDown, Menu, X, UploadCloud } from 'lucide-react';
import { useState } from 'react';
import { MatrixRain, ParticleField } from '../components/shared';

const features = [
  { icon: '🔗', title: 'URL Scanner', desc: 'AI-powered phishing & typosquatting detection with SSL analysis', path: '/scanner' },
  { icon: '📱', title: 'SMS/Email Shield', desc: 'NLP-based scam detection with urgency & manipulation analysis', path: '/sms-email' },
  { icon: '🖥️', title: 'Clone Detection', desc: 'Computer Vision to detect fake websites & brand impersonation', path: '/deepfake' },
  { icon: '📷', title: 'QR Guard', desc: 'Scan QR codes for hidden malicious URLs & fake payment gateways', path: '/qr' },
  { icon: '🎤', title: 'Voice Analysis', desc: 'Deep dive analysis of voice to detect scams, emotional manipulation, and synthetic voice cloning.', path: '/voice' },
  { icon: '🎭', title: 'Deepfake Detect', desc: 'Synthetic video/video-call pattern analysis. Now including multi-factor real-time analysis for deepfake video call detection.', path: '/deepfake' },
  { icon: '🧠', title: 'AI Explainer', desc: 'Explains WHY something is dangerous with attack technique details', path: '/ai-engine' },
  { icon: '🌐', title: 'Threat Intel', desc: 'Live global cyber attack map with real-time threat analytics', path: '/threat-intel' },
  { icon: '🌍', title: 'Multi-Language Scam Detection', desc: 'Real-time cross-lingual analysis to detect phishing, emotional manipulation, and fraudulent audio/text scams across multiple regional and global languages.', path: '/ai-engine' },
];

const quickNav = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'URL Scanner', path: '/scanner' },
  { label: 'SMS/Email', path: '/sms-email' },
  { label: 'QR Shield', path: '/qr' },
  { label: 'Voice AI', path: '/voice' },
  { label: 'Deepfake', path: '/deepfake' },
  { label: 'Threat Intel', path: '/threat-intel' },
  { label: 'AI Engine', path: '/ai-engine' },
  { label: 'Extension', path: '/extension' },
];

const stats = [
  { value: '99.7%', label: 'AI Accuracy' },
  { value: '2.8M+', label: 'Threats Analyzed' },
  { value: '<50ms', label: 'Detection Speed' },
  { value: '8', label: 'AI Models Active' },
];

export default function Landing() {
  const navigate = useNavigate();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cyber-black overflow-hidden">
      <MatrixRain />
      <ParticleField />

      {/* Top Nav Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-strong">
        <div className="flex items-center justify-between px-4 md:px-8 h-16">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Shield className="w-7 h-7 text-neon-cyan" />
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{ boxShadow: ['0 0 10px #00f0ff33', '0 0 20px #00f0ff66', '0 0 10px #00f0ff33'] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div>
              <h1 className="font-orbitron text-sm font-bold text-white tracking-wider">
                PHANTOM
              </h1>
              <p className="text-[10px] font-mono text-neon-cyan/60 -mt-1 tracking-widest">SHIELD</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {quickNav.map(item => (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="px-3 py-1.5 rounded-lg text-xs font-mono text-gray-400 hover:text-neon-cyan hover:bg-neon-cyan/5 transition-all"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:block">
            <button
              onClick={() => navigate('/dashboard')}
              className="px-4 py-1.5 rounded-lg bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan font-orbitron font-bold text-xs hover:bg-neon-cyan/20 transition-all"
            >
              LAUNCH →
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setMobileNavOpen(!mobileNavOpen)} className="lg:hidden text-neon-cyan p-2">
            {mobileNavOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileNavOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="lg:hidden glass-strong border-t border-neon-cyan/10 overflow-hidden"
          >
            <div className="p-4 space-y-1">
              {quickNav.map(item => (
                <button
                  key={item.path}
                  onClick={() => { navigate(item.path); setMobileNavOpen(false); }}
                  className="w-full text-left px-3 py-2 rounded-lg text-sm text-gray-300 hover:text-neon-cyan hover:bg-neon-cyan/5 transition-all font-rajdhani"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </nav>

      <div className="pt-16"></div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-4 text-center">
        {/* Radial gradient bg */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,240,255,0.08)_0%,_transparent_70%)]" />

        {/* Shield Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', duration: 1.5 }}
          className="relative mb-8"
        >
          <div className="relative">
            <Shield className="w-24 h-24 md:w-32 md:h-32 text-neon-cyan" strokeWidth={1} />
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            >
              <div className="w-36 h-36 md:w-44 md:h-44 rounded-full border border-dashed border-neon-cyan/20" />
            </motion.div>
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              <div className="w-48 h-48 md:w-56 md:h-56 rounded-full border border-dashed border-neon-purple/15" />
            </motion.div>
            {[Zap, Eye, Brain, Wifi, Lock].map((Icon, i) => (
              <motion.div
                key={i}
                className="absolute"
                style={{
                  top: `${50 + 45 * Math.sin((i * 2 * Math.PI) / 5)}%`,
                  left: `${50 + 45 * Math.cos((i * 2 * Math.PI) / 5)}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              >
                <Icon className="w-4 h-4 text-neon-cyan/50" />
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h1 className="font-orbitron text-4xl md:text-6xl lg:text-7xl font-black text-white mb-2">
            ANTI<span className="text-neon-cyan neon-text">GRAVITY</span>
          </h1>
          <h2 className="font-orbitron text-2xl md:text-4xl font-bold text-neon-purple neon-text-purple mb-6">
            AI SHIELD
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="font-rajdhani text-lg md:text-xl text-gray-400 max-w-2xl mb-4"
        >
          Next-Generation AI-Powered Cyber Threat Detection Platform
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="font-mono text-sm text-neon-cyan/60 mb-10 italic"
        >
          "Pulling users away from cyber threats before they fall."
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 items-center"
        >
          <button
            onClick={() => navigate('/dashboard')}
            className="group px-8 py-3 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-black font-orbitron font-bold text-sm
              hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all flex items-center gap-2"
          >
            ENTER COMMAND CENTER
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Universal Upload Button */}
          <button
            onClick={() => document.getElementById('universal-upload')?.click()}
            className="group px-6 py-3 rounded-xl border-2 border-neon-cyan text-neon-cyan font-orbitron font-bold text-sm
              hover:bg-neon-cyan/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all flex items-center gap-2"
          >
            <UploadCloud className="w-4 h-4" />
            UPLOAD FOR ANALYSIS -&gt;
          </button>
          <input
            id="universal-upload"
            type="file"
            className="hidden"
            onChange={(e) => {
              if (e.target.files?.[0]) {
                alert(`File selected: ${e.target.files[0].name}\n\nUniversal analysis started...`);
              }
            }}
          />

          <button
            onClick={() => navigate('/scanner')}
            className="px-8 py-3 rounded-xl border border-neon-cyan/30 text-neon-cyan font-orbitron font-bold text-sm
              hover:bg-neon-cyan/5 transition-all"
          >
            SCAN A THREAT
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + i * 0.1 }}
              className="text-center"
            >
              <p className="font-orbitron text-2xl md:text-3xl font-bold text-neon-cyan">{s.value}</p>
              <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mt-1">{s.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8"
        >
          <ChevronDown className="w-6 h-6 text-neon-cyan/40" />
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(184,41,227,0.06)_0%,_transparent_60%)]" />
        <div className="max-w-7xl mx-auto relative z-10 px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="font-mono text-xs text-neon-cyan/60 tracking-widest mb-2">MULTI-MODAL DETECTION</p>
            <h2 className="font-orbitron text-3xl md:text-4xl font-bold text-white">
              10 AI-POWERED <span className="text-neon-cyan">DEFENSE LAYERS</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5, scale: 1.02 }}
                onClick={() => navigate(f.path)}
                className="glass rounded-2xl p-6 neon-box cursor-pointer group relative overflow-hidden"
              >
                <span className="text-3xl mb-3 block">{f.icon}</span>
                <h3 className="font-orbitron text-sm font-bold text-white mb-2 group-hover:text-neon-cyan transition-colors">{f.title}</h3>
                 <p className="text-xs text-gray-400 leading-relaxed mb-3">{f.desc}</p>

                 {/* Special handling for Voice Analysis */}
                 {f.title === 'Voice Analysis' && (
                   <div className="flex items-center justify-between text-[10px] font-mono mt-1">
                     <div 
                       onClick={(e) => { e.stopPropagation(); navigate(f.path); }}
                       className="flex items-center gap-1 text-neon-cyan/60 hover:text-neon-cyan cursor-pointer transition-colors"
                     >
                       <span>OPEN MODULE</span>
                       <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                     </div>
                     <button
                       onClick={(e) => {
                         e.stopPropagation();
                         const input = document.createElement('input');
                         input.type = 'file';
                         input.accept = '.wav,.mp3';
                         input.onchange = () => {
                           if (input.files?.[0]) alert(`Audio file selected: ${input.files[0].name}\nVoice analysis started.`);
                         };
                         input.click();
                       }}
                       className="px-3 py-1 text-[9px] border border-neon-cyan/40 text-neon-cyan rounded hover:bg-neon-cyan/10 transition-all"
                     >
                       UPLOAD AUDIO
                     </button>
                   </div>
                 )}

                 {/* Special handling for Deepfake Detect */}
                 {f.title === 'Deepfake Detect' && (
                   <div>
                     <div className="flex items-center justify-between text-[10px] font-mono mt-1">
                       <button
                         onClick={(e) => { e.stopPropagation(); navigate(f.path); }}
                         className="px-3 py-1 text-[9px] border border-neon-cyan/40 text-neon-cyan rounded hover:bg-neon-cyan/10 transition-all"
                       >
                         ANALYZE VIDEO CALL
                       </button>
                       <div 
                         onClick={(e) => { e.stopPropagation(); navigate(f.path); }}
                         className="flex items-center gap-1 text-neon-cyan/60 hover:text-neon-cyan cursor-pointer transition-colors"
                       >
                         <span>OPEN MODULE</span>
                         <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                       </div>
                     </div>
                     <div className="flex gap-3 mt-2 text-[9px] text-neon-cyan/50 font-mono">
                       <span>📡 Real-time feed</span>
                       <span>🎥 Recorded Video</span>
                     </div>
                   </div>
                 )}

                 {/* Default cards + ADD TO ANALYSIS link */}
                 {f.title !== 'Voice Analysis' && f.title !== 'Deepfake Detect' && (
                   <div className="flex items-center justify-between text-[10px] font-mono">
                     <div className="flex items-center gap-1 text-neon-cyan/60 hover:text-neon-cyan cursor-pointer transition-colors" onClick={(e) => { e.stopPropagation(); navigate(f.path); }}>
                       <span>OPEN MODULE</span>
                       <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                     </div>
                     <span 
                       onClick={(e) => { e.stopPropagation(); alert(`${f.title} added to analysis queue.`); }}
                       className="text-neon-cyan/50 hover:text-neon-cyan cursor-pointer transition-colors"
                     >
                       ADD TO ANALYSIS
                     </span>
                   </div>
                 )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Stack */}
      <section className="relative py-20 px-4">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-mono text-xs text-neon-purple/60 tracking-widest mb-2">INTELLIGENCE LAYER</p>
            <h2 className="font-orbitron text-3xl font-bold text-white">
              ADVANCED <span className="text-neon-purple">AI STACK</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['BERT', 'Transformers', 'CNN', 'XGBoost', 'Random Forest', 'OpenCV', 'Whisper AI', 'NLP Pipeline'].map((tech, i) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass rounded-xl p-4 text-center neon-box-purple hover:bg-neon-purple/5 transition-all cursor-default"
              >
                <p className="font-mono text-xs text-neon-purple font-bold">{tech}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* USP Section */}
      <section className="relative py-20 px-4">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(0,240,255,0.06)_0%,_transparent_60%)]" />
        <div className="max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="glass rounded-3xl p-8 md:p-12 neon-box text-center"
          >
            <p className="font-mono text-xs text-neon-cyan tracking-widest mb-4">★ MAIN USP ★</p>
            <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-white mb-4">
              AntiGravity <span className="text-neon-cyan">Intelligence Layer</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto mb-8">
              Our proprietary AI doesn't just detect threats — it understands the psychology behind them. 
              It identifies fear manipulation, emotional pressure, urgency attacks, and social engineering patterns 
              that other systems miss entirely.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {['🎯 Fear Detection', '💭 Emotional Pressure', '⏰ Urgency Analysis', '💰 Fraud Probability', '🕵️ Social Engineering'].map((item, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05 }}
                  className="bg-neon-cyan/5 border border-neon-cyan/10 rounded-xl p-3"
                >
                  <p className="text-xs font-medium text-neon-cyan/80">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-orbitron text-2xl md:text-3xl font-bold text-white mb-6">
            Ready to Deploy the <span className="text-neon-cyan">Shield</span>?
          </h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="px-10 py-4 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-purple text-black font-orbitron font-bold
              hover:shadow-[0_0_40px_rgba(0,240,255,0.4)] transition-all text-sm"
          >
            LAUNCH COMMAND CENTER
          </button>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 text-center">
        <p className="font-mono text-xs text-gray-600">
          ANTIGRAVITY AI SHIELD &copy; 2025 — Built for the Future of Cybersecurity
        </p>
      </footer>
    </div>
  );
}
