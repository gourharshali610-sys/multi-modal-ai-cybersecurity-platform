import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Globe, AlertTriangle, TrendingUp, MapPin, Activity, BarChart3 } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, LineChart, Line, XAxis, YAxis } from 'recharts';
import { GlassCard, AnimatedCounter, SeverityBadge } from '../components/shared';
import { geoThreats, threatCategories } from '../data/mockData';

const attackTypes = [
  { name: 'Phishing', value: 35, color: '#00f0ff' },
  { name: 'SMS Scam', value: 20, color: '#b829e3' },
  { name: 'Deepfake', value: 12, color: '#ff2d7b' },
  { name: 'QR Attack', value: 10, color: '#39ff14' },
  { name: 'Voice Scam', value: 8, color: '#ff6d00' },
  { name: 'Clone Sites', value: 15, color: '#2979ff' },
];

const trendData = Array.from({ length: 30 }, (_, i) => ({
  day: i + 1,
  phishing: Math.floor(Math.random() * 500 + 200),
  scam: Math.floor(Math.random() * 300 + 100),
  deepfake: Math.floor(Math.random() * 150 + 50),
}));

export default function ThreatIntel() {
  const [activeAttacks, setActiveAttacks] = useState<{ x: number; y: number; size: number; id: number }[]>([]);

  useEffect(() => {
    const addAttack = () => {
      const id = Date.now();
      const attack = {
        id,
        x: Math.random() * 100,
        y: Math.random() * 80 + 10,
        size: Math.random() * 20 + 5,
      };
      setActiveAttacks(prev => [...prev.slice(-15), attack]);
    };
    const interval = setInterval(addAttack, 1500);
    addAttack();
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
          <Globe className="text-neon-cyan" />
          THREAT INTELLIGENCE
        </h1>
        <p className="text-sm text-gray-500 font-mono mt-1">Live global cyber attack monitoring & analytics</p>
      </div>

      {/* Global Attack Map */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-neon-red" />
            <p className="text-xs font-mono uppercase tracking-wider text-gray-400">Live Global Cyber Attack Map</p>
          </div>
          <motion.div
            className="flex items-center gap-2 text-[10px] font-mono text-neon-red"
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <div className="w-2 h-2 rounded-full bg-neon-red" />
            LIVE TRACKING
          </motion.div>
        </div>

        {/* Simplified World Map */}
        <div className="relative h-64 md:h-80 rounded-xl overflow-hidden bg-cyber-dark border border-white/5">
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-10">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={`h${i}`} className="absolute left-0 right-0 border-t border-neon-cyan/20" style={{ top: `${(i + 1) * 12}%` }} />
            ))}
            {Array.from({ length: 12 }, (_, i) => (
              <div key={`v${i}`} className="absolute top-0 bottom-0 border-l border-neon-cyan/20" style={{ left: `${(i + 1) * 8}%` }} />
            ))}
          </div>

          {/* Country threat points */}
          {geoThreats.map((threat, i) => {
            const x = ((threat.lng + 180) / 360) * 100;
            const y = ((90 - threat.lat) / 180) * 100;
            return (
              <motion.div
                key={i}
                className="absolute group cursor-pointer"
                style={{ left: `${x}%`, top: `${y}%` }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <motion.div
                  className="w-3 h-3 rounded-full bg-neon-red relative"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.8, 0.4, 0.8] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                >
                  <div className="absolute w-8 h-8 rounded-full border border-neon-red/20 -top-2.5 -left-2.5" />
                </motion.div>
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block z-10">
                  <div className="glass rounded-lg px-3 py-2 whitespace-nowrap">
                    <p className="text-xs font-bold text-white">{threat.country}</p>
                    <p className="text-[10px] font-mono text-neon-red">{threat.threats.toLocaleString()} attacks</p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Active attack animations */}
          {activeAttacks.map(attack => (
            <motion.div
              key={attack.id}
              className="absolute"
              style={{ left: `${attack.x}%`, top: `${attack.y}%` }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 3, opacity: 0 }}
              transition={{ duration: 2 }}
            >
              <div className="w-2 h-2 rounded-full bg-neon-cyan/60" />
            </motion.div>
          ))}

          {/* Map label */}
          <div className="absolute bottom-3 left-3 text-[10px] font-mono text-gray-600">
            ANTIGRAVITY THREAT MAP v3.7 — {geoThreats.reduce((a, b) => a + b.threats, 0).toLocaleString()} total threats tracked
          </div>
        </div>
      </GlassCard>

      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Countries Monitored', value: 195, icon: Globe, color: 'text-neon-cyan' },
          { label: 'Active Threats', value: 48293, icon: AlertTriangle, color: 'text-neon-red' },
          { label: 'Attacks / Hour', value: 1247, icon: Activity, color: 'text-neon-orange' },
          { label: 'Threat Groups', value: 342, icon: BarChart3, color: 'text-neon-purple' },
        ].map((stat, i) => (
          <GlassCard key={i}>
            <stat.icon className={`w-5 h-5 ${stat.color} mb-2`} />
            <p className={`font-orbitron text-xl font-bold ${stat.color}`}>
              <AnimatedCounter target={stat.value} />
            </p>
            <p className="text-[10px] font-mono text-gray-500 uppercase">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Attack Type Distribution */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-neon-purple" />
            <p className="text-xs font-mono uppercase tracking-wider text-gray-400">Attack Type Distribution</p>
          </div>
          <div className="flex items-center justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={attackTypes}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {attackTypes.map((entry, i) => (
                    <Cell key={i} fill={entry.color} fillOpacity={0.7} stroke={entry.color} strokeWidth={1} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: '#0d0d1a', border: '1px solid #ffffff15', borderRadius: 12, fontFamily: 'JetBrains Mono', fontSize: 11 }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-3 gap-2 mt-2">
            {attackTypes.map(a => (
              <div key={a.name} className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ background: a.color }} />
                <span className="text-[10px] font-mono text-gray-400">{a.name} ({a.value}%)</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Threat Origins */}
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-neon-red" />
            <p className="text-xs font-mono uppercase tracking-wider text-gray-400">Top Threat Origins</p>
          </div>
          <div className="space-y-3">
            {geoThreats.slice(0, 8).map((geo, i) => (
              <motion.div
                key={geo.country}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-3"
              >
                <span className="text-xs font-mono text-gray-600 w-4">{i + 1}</span>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-300">{geo.country}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-gray-500">{geo.threats.toLocaleString()}</span>
                      <SeverityBadge severity={i < 3 ? 'critical' : i < 5 ? 'high' : 'medium'} />
                    </div>
                  </div>
                  <div className="h-1 rounded-full bg-white/5">
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(geo.threats / geoThreats[0].threats) * 100}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      style={{ background: `linear-gradient(90deg, #ff1744, #ff6d00)` }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* 30-Day Trend */}
      <GlassCard>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-neon-cyan" />
          <p className="text-xs font-mono uppercase tracking-wider text-gray-400">30-Day Threat Trend</p>
          <div className="flex gap-4 ml-auto">
            <span className="flex items-center gap-1 text-[10px] font-mono text-neon-cyan"><div className="w-2 h-2 rounded-full bg-neon-cyan" /> Phishing</span>
            <span className="flex items-center gap-1 text-[10px] font-mono text-neon-purple"><div className="w-2 h-2 rounded-full bg-neon-purple" /> Scams</span>
            <span className="flex items-center gap-1 text-[10px] font-mono text-neon-pink"><div className="w-2 h-2 rounded-full bg-neon-pink" /> Deepfakes</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={trendData}>
            <XAxis dataKey="day" tick={{ fill: '#666', fontSize: 9, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#666', fontSize: 9, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#0d0d1a', border: '1px solid #ffffff15', borderRadius: 12, fontFamily: 'JetBrains Mono', fontSize: 11 }} />
            <Line type="monotone" dataKey="phishing" stroke="#00f0ff" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="scam" stroke="#b829e3" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="deepfake" stroke="#ff2d7b" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Rising Threats */}
      <GlassCard neon="red">
        <div className="flex items-center gap-2 mb-4">
          <AlertTriangle className="w-4 h-4 text-neon-red" />
          <p className="text-xs font-mono uppercase tracking-wider text-neon-red">Fastest Rising Threats</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {threatCategories.sort((a, b) => b.change - a.change).slice(0, 4).map((cat) => (
            <div key={cat.name} className="bg-red-500/5 rounded-xl p-4 border border-red-500/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-300">{cat.name}</span>
                <span className="text-xs font-mono text-red-400">+{cat.change}%</span>
              </div>
              <p className="font-orbitron text-lg font-bold text-white">{cat.count.toLocaleString()}</p>
              <div className="flex items-center gap-1 mt-1">
                <TrendingUp className="w-3 h-3 text-red-400" />
                <span className="text-[10px] font-mono text-red-400/60">30-day increase</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
