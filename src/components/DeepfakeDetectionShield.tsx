import { useState } from 'react';
import {
  Shield, Video, AlertTriangle, CheckCircle, Clock, Users,
  Zap, Cpu, Eye, Mic, BarChart3, Settings, LogOut, Play, Pause
} from 'lucide-react';
import { motion } from 'framer-motion';

interface DetectionCard {
  id: string;
  title: string;
  type: string;
  risk: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  score: number;
  duration: string;
  participants: number;
  timestamp: string;
  signals: string[];
  description: string;
}

const detectionCards: DetectionCard[] = [
  {
    id: '1',
    title: 'Video Conference Impersonation',
    type: 'Zoom Meeting',
    risk: 'CRITICAL',
    score: 94,
    duration: '18:42',
    participants: 4,
    timestamp: '2 min ago',
    signals: ['Deepfake face swap', 'Voice synthesis', 'Lip sync mismatch', 'Eye blink anomaly'],
    description: 'CEO impersonation detected in quarterly earnings call. Synthetic facial movements and audio fingerprint mismatch identified.',
  },
  {
    id: '2',
    title: 'Legitimate Business Call',
    type: 'Teams Call',
    risk: 'LOW',
    score: 12,
    duration: '24:15',
    participants: 3,
    timestamp: '14 min ago',
    signals: ['Natural prosody', 'Real-time eye tracking', 'Consistent lighting', 'Valid audio fingerprint'],
    description: 'Verified authentic communication. All biometric markers within normal human variance thresholds.',
  },
  {
    id: '3',
    title: 'Investor Pitch Deepfake',
    type: 'Webinar',
    risk: 'HIGH',
    score: 81,
    duration: '31:08',
    participants: 127,
    timestamp: '47 min ago',
    signals: ['GAN artifact patterns', 'Audio phase discontinuity', 'Micro-expression freeze', 'Background warping'],
    description: 'High-confidence synthetic media attempting to impersonate venture capital partner during funding round.',
  },
];

const navItems = [
  { icon: Video, label: 'Live Sessions', count: 12 },
  { icon: Mic, label: 'Voice Analysis', count: 87 },
  { icon: Eye, label: 'Visual Forensics', count: 34 },
  { icon: BarChart3, label: 'Threat Intel', count: 156 },
  { icon: Settings, label: 'Model Settings', count: 0 },
];

const aiModels = [
  { name: 'FaceForensics++', status: 'active', acc: '98.4%' },
  { name: 'Wav2Lip Detector', status: 'active', acc: '96.1%' },
  { name: 'EmotionNet v4', status: 'active', acc: '94.7%' },
  { name: 'Audio Fingerprint', status: 'active', acc: '99.2%' },
];

export default function DeepfakeDetectionShield() {
  const [selectedCard, setSelectedCard] = useState<string>('1');
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeNav, setActiveNav] = useState('Live Sessions');

  const selectedDetection = detectionCards.find(c => c.id === selectedCard) || detectionCards[0];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'CRITICAL': return { bg: 'bg-red-500/15', border: 'border-red-500/40', text: 'text-red-400' };
      case 'HIGH': return { bg: 'bg-orange-500/15', border: 'border-orange-500/40', text: 'text-orange-400' };
      case 'MEDIUM': return { bg: 'bg-amber-500/15', border: 'border-amber-500/40', text: 'text-amber-400' };
      case 'LOW': return { bg: 'bg-emerald-500/15', border: 'border-emerald-500/40', text: 'text-emerald-400' };
      default: return { bg: 'bg-cyan-500/15', border: 'border-cyan-500/40', text: 'text-cyan-400' };
    }
  };

  const riskStyle = getRiskColor(selectedDetection.risk);

  return (
    <div className="w-screen h-screen overflow-hidden bg-[#03040a] text-white flex flex-col font-sans">
      {/* HEADER BAR - Distinct top row, reduced height */}
      <header className="h-12 border-b border-cyan-400/15 bg-[#060914] flex items-center justify-between px-5 z-50 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5">
            <div className="relative">
              <Shield className="w-5 h-5 text-cyan-400" />
              <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-sm" />
            </div>
            <div>
              <span className="font-bold tracking-[1.5px] text-sm">ANTI-GRAVITY</span>
              <span className="ml-1 text-[10px] text-cyan-400 tracking-[3px]">AI SHIELD</span>
            </div>
          </div>
          <div className="h-3 w-px bg-white/20 mx-1" />
          <div className="text-[10px] font-mono text-cyan-400/70 tracking-widest">DEEPFAKE DETECTION v3.2</div>
        </div>

        <div className="flex items-center gap-5 text-xs">
          <div className="flex items-center gap-1.5 px-3 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/30">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-emerald-400">48 NODES ONLINE</span>
          </div>
          <div className="font-mono text-cyan-400/70">LIVE FEED · UTC 14:32:09</div>
          <div className="flex items-center gap-2 pl-3 border-l border-white/10">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500" />
            <span className="text-xs text-white/70">DR. VOSS</span>
          </div>
          <button className="p-1.5 hover:bg-white/5 rounded transition-colors">
            <LogOut className="w-3.5 h-3.5 text-white/50" />
          </button>
        </div>
      </header>

      {/* MAIN FLEX CONTAINER */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* LEFT NAVIGATION SIDEBAR - Fixed width, full height */}
        <aside className="w-56 bg-[#060914] border-r border-cyan-400/15 flex flex-col flex-shrink-0">
          
          {/* NAVIGATION SECTION */}
          <div className="px-4 pt-4 pb-2">
            <div className="text-[10px] font-mono tracking-[1.5px] text-cyan-400/60 mb-2 px-2">NAVIGATION</div>
            <div className="space-y-0.5">
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = activeNav === item.label;
                return (
                  <button
                    key={index}
                    onClick={() => setActiveNav(item.label)}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-sm transition-all group ${isActive ? 'bg-cyan-400/10 text-cyan-300' : 'text-white/70 hover:bg-white/5 hover:text-white/90'}`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-3.5 h-3.5" />
                      <span className="font-medium tracking-wide text-xs">{item.label}</span>
                    </div>
                    {item.count > 0 && (
                      <span className="font-mono text-[10px] px-1.5 py-px rounded bg-white/10 text-white/50 group-hover:bg-white/15">{item.count}</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* AI STATUS SECTION */}
          <div className="px-4 pt-4 border-t border-white/10 mt-auto">
            <div className="text-[10px] font-mono tracking-[1.5px] text-cyan-400/60 mb-2 px-2">AI STATUS</div>
            <div className="space-y-1.5 px-2">
              {aiModels.map((model, idx) => (
                <div key={idx} className="flex items-center justify-between text-[10px]">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-3 h-3 text-cyan-400/70" />
                    <span className="text-white/80">{model.name}</span>
                  </div>
                  <div className="font-mono text-emerald-400">{model.acc}</div>
                </div>
              ))}
            </div>

            <div className="mt-4 mx-2 p-3 rounded-lg bg-[#0a0f22] border border-cyan-400/10">
              <div className="flex items-center justify-between text-[10px] mb-1">
                <span className="text-white/60">Model Ensemble</span>
                <span className="font-mono text-emerald-400">4/4</span>
              </div>
              <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-full bg-gradient-to-r from-cyan-400 via-purple-500 to-emerald-400 rounded-full" />
              </div>
              <div className="text-[9px] text-white/40 mt-1 font-mono">97.8% AVG ACCURACY</div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT AREA - To the right of sidebar */}
        <main className="flex-1 overflow-y-auto bg-[#03040a] p-6">
          <div className="max-w-[1280px] mx-auto">
            
            {/* Section Header */}
            <div className="flex items-center justify-between mb-5">
              <div>
                <div className="font-bold text-xl tracking-wider">DEEPFAKE DETECTION SHIELD</div>
                <div className="text-xs text-white/50 font-mono mt-0.5">Real-time video &amp; audio forensics • 1,284 sessions analyzed today</div>
              </div>
              <div className="flex items-center gap-2 text-xs">
                <div className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-3 h-3" /> 3 CRITICAL
                </div>
                <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle className="w-3 h-3" /> 241 VERIFIED
                </div>
              </div>
            </div>

            {/* DETECTION CARDS GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {detectionCards.map((card) => {
                const style = getRiskColor(card.risk);
                const isSelected = selectedCard === card.id;
                
                return (
                  <motion.div
                    key={card.id}
                    onClick={() => setSelectedCard(card.id)}
                    whileHover={{ scale: 1.01 }}
                    className={`glass rounded-2xl p-5 cursor-pointer transition-all border ${isSelected ? 'border-cyan-400/60 ring-1 ring-cyan-400/30' : 'border-white/10 hover:border-white/20'}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="font-semibold text-base tracking-tight">{card.title}</div>
                        <div className="text-xs text-white/50 mt-0.5 font-mono">{card.type} • {card.timestamp}</div>
                      </div>
                      <div className={`px-2.5 py-px rounded text-[10px] font-mono font-bold tracking-wider ${style.bg} ${style.border} ${style.text}`}>
                        {card.risk}
                      </div>
                    </div>

                    <div className="flex items-center gap-6 text-sm mb-4">
                      <div>
                        <div className="text-xs text-white/50">RISK SCORE</div>
                        <div className={`font-display text-4xl font-bold tabular-nums ${style.text}`}>{card.score}</div>
                      </div>
                      <div className="flex-1 pt-5">
                        <div className="h-px bg-gradient-to-r from-white/20 via-white/10 to-transparent" />
                        <div className="flex justify-between text-[10px] text-white/50 mt-1 font-mono">
                          <span>0</span><span>100</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-xs text-white/60 font-mono">
                      <div className="flex items-center gap-1"><Clock className="w-3 h-3" /> {card.duration}</div>
                      <div className="flex items-center gap-1"><Users className="w-3 h-3" /> {card.participants}</div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* SELECTED DETECTION DETAIL PANEL */}
            <div className="mt-6 glass-strong rounded-3xl p-7 border border-white/10">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <div className={`px-3 py-px rounded text-xs font-mono font-bold tracking-widest ${riskStyle.bg} ${riskStyle.border} ${riskStyle.text}`}>
                      {selectedDetection.risk} • {selectedDetection.score}/100
                    </div>
                    <div className="text-xs font-mono text-white/40">{selectedDetection.type.toUpperCase()} • {selectedDetection.timestamp}</div>
                  </div>
                  <h2 className="font-display text-2xl font-bold mt-2 tracking-tight">{selectedDetection.title}</h2>
                  <p className="text-sm text-white/70 mt-2 max-w-3xl leading-relaxed">{selectedDetection.description}</p>
                </div>

                <button 
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono tracking-wider transition-all"
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isPlaying ? 'PAUSE FORENSICS' : 'RUN FORENSICS'}
                </button>
              </div>

              {/* Signals */}
              <div className="mt-6">
                <div className="text-xs font-mono text-cyan-400/70 tracking-[1px] mb-3">DETECTED SIGNALS</div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {selectedDetection.signals.map((signal, index) => (
                    <div key={index} className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[#0a0f22] border border-white/10 text-sm">
                      <Zap className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0" />
                      <span className="text-white/80 text-xs">{signal}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom meta */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/50">
                <div>SESSION ID: DF-{selectedDetection.id}A4B92</div>
                <div>ANALYSIS TIME: 0.84s • MODELS: 4/4</div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
