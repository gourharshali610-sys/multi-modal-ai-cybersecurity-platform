import { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Scanner from './pages/Scanner';
import SMSEmail from './pages/SMSEmail';
import QRScanner from './pages/QRScanner';
import VoiceAnalysis from './pages/VoiceAnalysis';
import Deepfake from './pages/Deepfake';
import ThreatIntel from './pages/ThreatIntel';
import AIEngine from './pages/AIEngine';
import Extension from './pages/Extension';

function BootScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState(0);

  const phases = [
    'INITIALIZING CORE SYSTEMS...',
    'LOADING AI MODELS...',
    'CONNECTING TO THREAT INTELLIGENCE...',
    'BERT-PHISH: ONLINE ✓',
    'CNN-CLONE: ONLINE ✓',
    'XGBOOST-FRAUD: ONLINE ✓',
    'WHISPER-GUARD: ONLINE ✓',
    'DEEPSCAN-V2: ONLINE ✓',
    'ALL SYSTEMS OPERATIONAL',
    'LAUNCHING ANTIGRAVITY AI SHIELD...',
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        return p + 2;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const newPhase = Math.min(Math.floor(progress / 10), phases.length - 1);
    setPhase(newPhase);
  }, [progress, phases.length]);

  return (
    <motion.div
      className="fixed inset-0 bg-cyber-black z-[9999] flex flex-col items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(0,240,255,0.04)_0%,_transparent_70%)]" />

      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 text-center"
      >
        {/* Shield Logo */}
        <div className="mb-8">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" className="mx-auto">
            <motion.path
              d="M12 2L3 7v5c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"
              stroke="#00f0ff"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </svg>
        </div>

        <h1 className="font-orbitron text-2xl md:text-3xl font-black text-white mb-1">
          ANTI<span className="text-neon-cyan">GRAVITY</span>
        </h1>
        <p className="font-orbitron text-sm text-neon-purple mb-8">AI SHIELD</p>

        {/* Progress Bar */}
        <div className="w-72 mx-auto mb-4">
          <div className="h-1 rounded-full bg-white/5 overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-purple"
              style={{ width: `${progress}%` }}
              transition={{ duration: 0.1 }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="text-[10px] font-mono text-gray-600">{progress}%</span>
            <span className="text-[10px] font-mono text-neon-cyan/60">v3.7.1</span>
          </div>
        </div>

        {/* Phase Text */}
        <motion.p
          key={phase}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-mono text-xs text-neon-cyan/80"
        >
          {'>'} {phases[phase]}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}

export default function App() {
  const [booted, setBooted] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!booted && <BootScreen onComplete={() => setBooted(true)} />}
      </AnimatePresence>

      {booted && (
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/scanner" element={<Scanner />} />
              <Route path="/sms-email" element={<SMSEmail />} />
              <Route path="/qr" element={<QRScanner />} />
              <Route path="/voice" element={<VoiceAnalysis />} />
              <Route path="/deepfake" element={<Deepfake />} />
              <Route path="/threat-intel" element={<ThreatIntel />} />
              <Route path="/ai-engine" element={<AIEngine />} />
              <Route path="/extension" element={<Extension />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      )}
    </>
  );
}
