import { motion } from 'framer-motion';
import { Brain, Cpu, Database, Network, Zap, Shield, TrendingUp, Eye } from 'lucide-react';
import { GlassCard, ThreatGauge, AnimatedCounter } from '../components/shared';
import { aiModels } from '../data/mockData';

const pipeline = [
  { step: 1, name: 'Data Ingestion', desc: 'URLs, SMS, emails, voice, video, QR codes', icon: Database, color: 'neon-cyan' },
  { step: 2, name: 'Feature Extraction', desc: 'NLP tokenization, CV processing, audio spectral', icon: Eye, color: 'neon-blue' },
  { step: 3, name: 'AI Model Inference', desc: 'BERT, CNN, XGBoost, Whisper, DeepScan', icon: Brain, color: 'neon-purple' },
  { step: 4, name: 'Threat Classification', desc: 'Multi-label classification & scoring', icon: Shield, color: 'neon-orange' },
  { step: 5, name: 'Explanation Generation', desc: 'XAI reasoning with human-readable output', icon: Zap, color: 'neon-green' },
  { step: 6, name: 'Response & Alert', desc: 'Real-time alerts, blocking, reporting', icon: Network, color: 'neon-red' },
];

export default function AIEngine() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
          <Brain className="text-neon-cyan" />
          AI ENGINE
        </h1>
        <p className="text-sm text-gray-500 font-mono mt-1">Advanced ML pipeline architecture & model status</p>
      </div>

      {/* AI Pipeline */}
      <GlassCard>
        <div className="flex items-center gap-2 mb-6">
          <Cpu className="w-4 h-4 text-neon-purple" />
          <p className="text-xs font-mono uppercase tracking-wider text-gray-400">AI Processing Pipeline</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {pipeline.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative"
            >
              <div className={`bg-${step.color}/5 border border-${step.color}/20 rounded-xl p-4 text-center h-full`}
                style={{
                  background: `rgba(${step.color === 'neon-cyan' ? '0,240,255' : step.color === 'neon-blue' ? '41,121,255' : step.color === 'neon-purple' ? '184,41,227' : step.color === 'neon-orange' ? '255,109,0' : step.color === 'neon-green' ? '57,255,20' : '255,23,68'}, 0.03)`,
                  borderColor: `rgba(${step.color === 'neon-cyan' ? '0,240,255' : step.color === 'neon-blue' ? '41,121,255' : step.color === 'neon-purple' ? '184,41,227' : step.color === 'neon-orange' ? '255,109,0' : step.color === 'neon-green' ? '57,255,20' : '255,23,68'}, 0.15)`,
                }}
              >
                <div className="font-orbitron text-lg font-bold text-gray-600 mb-2">0{step.step}</div>
                <step.icon className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                <p className="text-xs font-bold text-white mb-1">{step.name}</p>
                <p className="text-[10px] text-gray-500">{step.desc}</p>
              </div>
              {i < pipeline.length - 1 && (
                <div className="hidden xl:block absolute top-1/2 -right-3 text-gray-600">→</div>
              )}
            </motion.div>
          ))}
        </div>
      </GlassCard>

      {/* Model Grid */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4 text-neon-green" />
          <p className="text-xs font-mono uppercase tracking-wider text-gray-400">Active AI Models</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {aiModels.map((model, i) => (
            <GlassCard key={model.name} neon={i % 2 === 0 ? 'cyan' : 'purple'}>
              <div className="flex items-center justify-between mb-3">
                <div>
                  <p className="font-mono text-sm font-bold text-white">{model.name}</p>
                  <p className="text-[10px] text-gray-500">{model.type}</p>
                </div>
                <motion.div
                  className="w-2.5 h-2.5 rounded-full bg-neon-green"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
                />
              </div>
              <div className="flex items-center justify-between mb-3">
                <ThreatGauge score={model.accuracy} size={70} label="" />
                <div className="text-right">
                  <p className="font-orbitron text-lg font-bold text-neon-cyan">{model.accuracy}%</p>
                  <p className="text-[10px] font-mono text-gray-500">Accuracy</p>
                </div>
              </div>
              <div className="bg-black/20 rounded-lg p-2">
                <p className="text-[10px] font-mono text-gray-400">{model.purpose}</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Architecture Overview */}
      <GlassCard neon="purple">
        <div className="flex items-center gap-2 mb-6">
          <Network className="w-4 h-4 text-neon-purple" />
          <p className="text-xs font-mono uppercase tracking-wider text-neon-purple">System Architecture</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Frontend */}
          <div className="space-y-3">
            <h3 className="font-orbitron text-sm font-bold text-neon-cyan">FRONTEND</h3>
            {['React.js + TypeScript', 'Tailwind CSS', 'Framer Motion', 'Recharts', 'WebSocket Client'].map(tech => (
              <div key={tech} className="flex items-center gap-2 bg-neon-cyan/5 rounded-lg p-2">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
                <span className="text-xs font-mono text-gray-400">{tech}</span>
              </div>
            ))}
          </div>

          {/* Backend */}
          <div className="space-y-3">
            <h3 className="font-orbitron text-sm font-bold text-neon-purple">BACKEND</h3>
            {['FastAPI (Python)', 'Node.js Gateway', 'Redis Cache', 'MongoDB Atlas', 'WebSocket Server'].map(tech => (
              <div key={tech} className="flex items-center gap-2 bg-neon-purple/5 rounded-lg p-2">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-purple" />
                <span className="text-xs font-mono text-gray-400">{tech}</span>
              </div>
            ))}
          </div>

          {/* AI/ML */}
          <div className="space-y-3">
            <h3 className="font-orbitron text-sm font-bold text-neon-green">AI / ML LAYER</h3>
            {['PyTorch + TensorFlow', 'Hugging Face Transformers', 'OpenCV + Whisper', 'scikit-learn + XGBoost', 'ONNX Runtime'].map(tech => (
              <div key={tech} className="flex items-center gap-2 bg-neon-green/5 rounded-lg p-2">
                <div className="w-1.5 h-1.5 rounded-full bg-neon-green" />
                <span className="text-xs font-mono text-gray-400">{tech}</span>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Performance Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Parameters', value: 847, suffix: 'M', color: 'text-neon-cyan' },
          { label: 'Inference Time', value: 47, suffix: 'ms', color: 'text-neon-green' },
          { label: 'Training Data', value: 12, suffix: 'M samples', color: 'text-neon-purple' },
          { label: 'Model Updates', value: 2847, suffix: '/day', color: 'text-neon-orange' },
        ].map((stat, i) => (
          <GlassCard key={i}>
            <p className="text-[10px] font-mono text-gray-500 uppercase mb-2">{stat.label}</p>
            <p className={`font-orbitron text-xl font-bold ${stat.color}`}>
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
            </p>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}
