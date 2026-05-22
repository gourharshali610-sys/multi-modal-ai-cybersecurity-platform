import { motion } from 'framer-motion';
import { ReactNode, useEffect, useState } from 'react';

// ── GlassCard ──
export function GlassCard({ children, className = '', neon = 'cyan', onClick }: {
  children: ReactNode; className?: string; neon?: 'cyan' | 'red' | 'green' | 'purple' | 'orange'; onClick?: () => void;
}) {
  const neonMap = {
    cyan: 'neon-box', red: 'neon-box-red', green: 'neon-box-green', purple: 'neon-box-purple', orange: 'neon-box',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      onClick={onClick}
      className={`glass rounded-2xl p-6 ${neonMap[neon]} ${className} ${onClick ? 'cursor-pointer hover:scale-[1.02] transition-transform' : ''}`}
    >
      {children}
    </motion.div>
  );
}

// ── ThreatGauge ──
export function ThreatGauge({ score, size = 160, label = 'Threat Score' }: { score: number; size?: number; label?: string }) {
  const [animatedScore, setAnimatedScore] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => setAnimatedScore(score), 300);
    return () => clearTimeout(timer);
  }, [score]);

  const radius = (size - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (animatedScore / 100) * circumference;
  const color = score >= 80 ? '#ff1744' : score >= 50 ? '#ff6d00' : score >= 25 ? '#ffab00' : '#39ff14';
  const glowColor = score >= 80 ? '#ff174466' : score >= 50 ? '#ff6d0066' : score >= 25 ? '#ffab0066' : '#39ff1466';

  return (
    <div className="flex flex-col items-center gap-2">
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,0.05)" strokeWidth="8" fill="none" />
        <motion.circle
          cx={size / 2} cy={size / 2} r={radius}
          stroke={color} strokeWidth="8" fill="none" strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{ filter: `drop-shadow(0 0 8px ${glowColor})` }}
        />
        <text
          x={size / 2} y={size / 2}
          textAnchor="middle" dominantBaseline="middle"
          fill={color} fontSize={size * 0.22} fontFamily="Orbitron" fontWeight="700"
          transform={`rotate(90, ${size / 2}, ${size / 2})`}
        >
          {animatedScore}
        </text>
      </svg>
      <span className="text-xs font-mono uppercase tracking-widest opacity-60">{label}</span>
    </div>
  );
}

// ── Animated Counter ──
export function AnimatedCounter({ target, duration = 2000, prefix = '', suffix = '' }: {
  target: number; duration?: number; prefix?: string; suffix?: string;
}) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
}

// ── Severity Badge ──
export function SeverityBadge({ severity }: { severity: string }) {
  const colors: Record<string, string> = {
    critical: 'bg-red-500/20 text-red-400 border-red-500/30',
    high: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    low: 'bg-green-500/20 text-green-400 border-green-500/30',
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full border font-mono uppercase ${colors[severity] || colors.low}`}>
      {severity}
    </span>
  );
}

// ── Scanning Animation ──
export function ScanAnimation({ isScanning }: { isScanning: boolean }) {
  if (!isScanning) return null;
  return (
    <div className="relative w-full h-48 rounded-xl overflow-hidden glass my-4">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="absolute rounded-full border border-neon-cyan/30"
              style={{ width: 80 + i * 50, height: 80 + i * 50, left: -(40 + i * 25), top: -(40 + i * 25) }}
              animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
            />
          ))}
          <motion.div
            className="w-16 h-16 rounded-full bg-neon-cyan/20 border-2 border-neon-cyan flex items-center justify-center"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <motion.div
              className="w-2 h-2 rounded-full bg-neon-cyan"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </div>
      <motion.div
        className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
        animate={{ top: ['0%', '100%', '0%'] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      />
      <div className="absolute bottom-4 left-0 right-0 text-center">
        <motion.p
          className="font-mono text-sm text-neon-cyan"
          animate={{ opacity: [1, 0.5, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
        >
          {'>'} AI SCANNING IN PROGRESS...
        </motion.p>
      </div>
    </div>
  );
}

// ── Particle Background ──
export function ParticleField() {
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-neon-cyan/20"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ y: [0, -30, 0], opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
        />
      ))}
    </div>
  );
}

// ── Verdict Display ──
export function VerdictBanner({ verdict, score }: { verdict: string; score: number }) {
  const config: Record<string, { bg: string; border: string; text: string; icon: string }> = {
    safe: { bg: 'bg-green-500/10', border: 'border-green-500/30', text: 'text-green-400', icon: '🛡️' },
    suspicious: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400', icon: '⚠️' },
    dangerous: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400', icon: '🔥' },
    critical: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', icon: '☠️' },
  };
  const c = config[verdict] || config.safe;
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className={`${c.bg} ${c.border} border rounded-2xl p-6 flex items-center gap-6`}
    >
      <span className="text-5xl">{c.icon}</span>
      <div>
        <h3 className={`font-orbitron text-2xl font-bold uppercase ${c.text}`}>{verdict}</h3>
        <p className="text-sm opacity-60 font-mono">AI Risk Score: {score}/100</p>
      </div>
      <div className="ml-auto">
        <ThreatGauge score={score} size={100} label="" />
      </div>
    </motion.div>
  );
}

// ── Matrix Rain Column ──
export function MatrixRain() {
  const columns = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    chars: Array.from({ length: 15 }, () => String.fromCharCode(0x30A0 + Math.random() * 96)),
    x: i * 5 + Math.random() * 3,
    speed: Math.random() * 15 + 8,
    delay: Math.random() * 5,
  }));
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-[0.07]">
      {columns.map(col => (
        <motion.div
          key={col.id}
          className="absolute top-0 font-mono text-xs text-neon-green whitespace-pre leading-4"
          style={{ left: `${col.x}%` }}
          initial={{ y: '-100%' }}
          animate={{ y: '100vh' }}
          transition={{ duration: col.speed, repeat: Infinity, delay: col.delay, ease: 'linear' }}
        >
          {col.chars.join('\n')}
        </motion.div>
      ))}
    </div>
  );
}
