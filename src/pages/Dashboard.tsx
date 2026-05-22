import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Shield, AlertTriangle, Activity, Eye, TrendingUp, Zap, Target, Skull } from 'lucide-react';
import { GlassCard, AnimatedCounter, SeverityBadge, ThreatGauge } from '../components/shared';
import { liveAlerts, threatStats, threatCategories, timelineData, targetedBrands } from '../data/mockData';

export default function Dashboard() {
  const [currentAlertIndex, setCurrentAlertIndex] = useState(0);
  const [systemTime, setSystemTime] = useState(new Date());

  useEffect(() => {
    const t1 = setInterval(() => setCurrentAlertIndex(p => (p + 1) % liveAlerts.length), 3000);
    const t2 = setInterval(() => setSystemTime(new Date()), 1000);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
            <Shield className="text-neon-cyan" />
            COMMAND CENTER
          </h1>
          <p className="text-sm text-gray-500 font-mono mt-1">Real-time Cyber Threat Intelligence Dashboard</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="glass rounded-lg px-4 py-2 font-mono text-xs text-neon-cyan">
            {systemTime.toLocaleTimeString()} UTC
          </div>
          <motion.div
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="glass rounded-lg px-4 py-2 font-mono text-xs text-neon-green flex items-center gap-2"
          >
            <div className="w-2 h-2 rounded-full bg-neon-green" />
            LIVE
          </motion.div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Scanned', value: threatStats.totalScanned, icon: Eye, color: 'text-neon-cyan', suffix: '' },
          { label: 'Threats Blocked', value: threatStats.threatsBlocked, icon: Shield, color: 'text-neon-red', suffix: '' },
          { label: 'Active Monitors', value: threatStats.activeMonitors, icon: Activity, color: 'text-neon-green', suffix: '' },
          { label: 'AI Accuracy', value: threatStats.aiAccuracy, icon: Target, color: 'text-neon-purple', suffix: '%' },
        ].map((kpi, i) => (
          <GlassCard key={i}>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-mono text-gray-500 uppercase tracking-wider">{kpi.label}</p>
                <p className={`font-orbitron text-2xl font-bold mt-2 ${kpi.color}`}>
                  <AnimatedCounter target={kpi.value} suffix={kpi.suffix} />
                </p>
              </div>
              <div className={`p-2 rounded-lg bg-white/5 ${kpi.color}`}>
                <kpi.icon size={20} />
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Threat Gauge + Live Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="flex flex-col items-center justify-center" neon="cyan">
          <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-4">Global Threat Level</p>
          <ThreatGauge score={73} size={180} label="ELEVATED" />
          <div className="flex gap-4 mt-4">
            {[
              { label: 'LOW', color: 'text-green-400' },
              { label: 'MED', color: 'text-yellow-400' },
              { label: 'HIGH', color: 'text-orange-400' },
              { label: 'CRIT', color: 'text-red-400' },
            ].map(l => (
              <span key={l.label} className={`text-[10px] font-mono ${l.color}`}>{l.label}</span>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-2" neon="red">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-4 h-4 text-neon-red" />
            <p className="text-xs font-mono text-neon-red uppercase tracking-wider">Live Threat Feed</p>
            <motion.div
              className="w-2 h-2 rounded-full bg-neon-red ml-2"
              animate={{ opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>
          <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
            {liveAlerts.map((alert, i) => (
              <motion.div
                key={alert.id}
                initial={i === currentAlertIndex ? { x: -20, opacity: 0 } : {}}
                animate={{ x: 0, opacity: 1 }}
                className={`flex items-start gap-3 p-3 rounded-lg transition-all ${
                  i === currentAlertIndex ? 'bg-white/5 border border-white/10' : ''
                }`}
              >
                <Skull className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                  alert.severity === 'critical' ? 'text-red-400' :
                  alert.severity === 'high' ? 'text-orange-400' : 'text-yellow-400'
                }`} />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <SeverityBadge severity={alert.severity} />
                    <span className="text-[10px] font-mono text-gray-600">{alert.source}</span>
                    <span className="text-[10px] font-mono text-gray-600 ml-auto">{alert.timestamp}</span>
                  </div>
                  <p className="text-sm text-gray-300 mt-1 truncate">{alert.message}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Timeline Chart */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-neon-cyan" />
            <p className="text-xs font-mono text-gray-500 uppercase tracking-wider">Threat Timeline — 24H</p>
          </div>
          <div className="flex gap-4">
            <span className="flex items-center gap-1 text-[10px] font-mono text-neon-red">
              <div className="w-2 h-2 rounded-full bg-neon-red" /> Detected
            </span>
            <span className="flex items-center gap-1 text-[10px] font-mono text-neon-cyan">
              <div className="w-2 h-2 rounded-full bg-neon-cyan" /> Blocked
            </span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={timelineData}>
            <defs>
              <linearGradient id="gradThreats" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff1744" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#ff1744" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradBlocked" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#00f0ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="time" tick={{ fill: '#666', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#666', fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: '#0d0d1a', border: '1px solid #00f0ff33', borderRadius: 12, fontFamily: 'JetBrains Mono', fontSize: 11 }}
              labelStyle={{ color: '#00f0ff' }}
            />
            <Area type="monotone" dataKey="threats" stroke="#ff1744" fill="url(#gradThreats)" strokeWidth={2} />
            <Area type="monotone" dataKey="blocked" stroke="#00f0ff" fill="url(#gradBlocked)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Categories + Targeted Brands */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-4 h-4 text-neon-purple" />
            <p className="text-xs font-mono text-gray-500 uppercase tracking-wider">Threat Categories</p>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={threatCategories} layout="vertical">
              <XAxis type="number" tick={{ fill: '#666', fontSize: 9, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fill: '#aaa', fontSize: 10, fontFamily: 'Rajdhani' }} axisLine={false} tickLine={false} width={90} />
              <Tooltip
                contentStyle={{ background: '#0d0d1a', border: '1px solid #b829e333', borderRadius: 12, fontFamily: 'JetBrains Mono', fontSize: 11 }}
              />
              <Bar dataKey="count" radius={[0, 6, 6, 0]}>
                {threatCategories.map((_, i) => (
                  <Cell key={i} fill={['#00f0ff', '#b829e3', '#ff2d7b', '#39ff14', '#ff6d00', '#2979ff', '#ffab00'][i]} fillOpacity={0.7} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard>
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-neon-red" />
            <p className="text-xs font-mono text-gray-500 uppercase tracking-wider">Most Targeted Brands</p>
          </div>
          <div className="space-y-3">
            {targetedBrands.slice(0, 6).map((brand, i) => (
              <div key={brand.name} className="flex items-center gap-3">
                <span className="text-lg w-8 text-center">{brand.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-300">{brand.name}</span>
                    <span className="text-xs font-mono text-gray-500">{brand.attacks.toLocaleString()}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${(brand.attacks / targetedBrands[0].attacks) * 100}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      style={{
                        background: `linear-gradient(90deg, ${
                          ['#ff1744', '#ff6d00', '#ffab00', '#2979ff', '#39ff14', '#b829e3'][i]
                        }, transparent)`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Radar / AI Status */}
      <GlassCard>
        <div className="flex items-center gap-2 mb-6">
          <Activity className="w-4 h-4 text-neon-green" />
          <p className="text-xs font-mono text-gray-500 uppercase tracking-wider">AI Defense Grid — Active Models</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { name: 'BERT-Phish', status: 'active', load: 67, type: 'NLP' },
            { name: 'CNN-Clone', status: 'active', load: 43, type: 'Vision' },
            { name: 'XGBoost-Fraud', status: 'active', load: 81, type: 'ML' },
            { name: 'Whisper-Guard', status: 'active', load: 29, type: 'Audio' },
            { name: 'DeepScan-V2', status: 'active', load: 55, type: 'Deep Learning' },
            { name: 'RF-Sentinel', status: 'active', load: 72, type: 'Ensemble' },
            { name: 'EmotionNet', status: 'active', load: 38, type: 'Sentiment' },
            { name: 'QR-Vision', status: 'standby', load: 12, type: 'CV + OCR' },
          ].map((model, i) => (
            <motion.div
              key={model.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white/[0.02] rounded-xl p-4 border border-white/5 hover:border-neon-cyan/20 transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                <motion.div
                  className={`w-2 h-2 rounded-full ${model.status === 'active' ? 'bg-neon-green' : 'bg-yellow-500'}`}
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                />
                <span className="text-[10px] font-mono text-gray-500 uppercase">{model.status}</span>
              </div>
              <p className="font-mono text-xs font-bold text-white">{model.name}</p>
              <p className="text-[10px] text-gray-500 mb-2">{model.type}</p>
              <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-neon-cyan/60"
                  initial={{ width: 0 }}
                  animate={{ width: `${model.load}%` }}
                  transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                />
              </div>
              <p className="text-[10px] font-mono text-gray-600 mt-1">{model.load}% load</p>
            </motion.div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
