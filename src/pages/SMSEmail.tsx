import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareWarning, Mail, Smartphone, AlertTriangle, Brain, Zap } from 'lucide-react';
import { GlassCard, ScanAnimation, VerdictBanner, ThreatGauge } from '../components/shared';
import { sampleSMS, type ScanResult } from '../data/mockData';

const sampleMessages = [
  { type: 'sms', text: 'Your account has been compromised! Click here immediately to secure it: bit.ly/3xK9mN2' },
  { type: 'sms', text: 'Congratulations! You won Rs.50,00,000 in our lucky draw. Send your bank details to claim.' },
  { type: 'email', text: 'Dear Customer, your bank account will be suspended in 24 hours. Verify now: click here' },
  { type: 'sms', text: 'Your OTP is 847291. If you did not request this, call +91-9876543210 immediately to block.' },
];

function analyzeSMSEmail(text: string): ScanResult {
  const lower = text.toLowerCase();
  if (sampleSMS[text]) return sampleSMS[text];

  const threats: string[] = [];
  let score = 0;
  const manipulations: string[] = [];

  // Urgency detection
  const urgencyWords = ['immediately', 'urgent', 'now', 'hurry', 'fast', 'quick', 'expire', 'suspended', 'last chance', '24 hours', 'limited time'];
  for (const w of urgencyWords) {
    if (lower.includes(w)) { threats.push(`Urgency manipulation: "${w}"`); score += 12; manipulations.push('⏰ Urgency Attack'); break; }
  }

  // Fear detection
  const fearWords = ['compromised', 'hacked', 'stolen', 'block', 'suspend', 'illegal', 'police', 'arrest', 'lawsuit', 'virus', 'infected'];
  for (const w of fearWords) {
    if (lower.includes(w)) { threats.push(`Fear-based language: "${w}"`); score += 15; manipulations.push('😨 Fear Manipulation'); break; }
  }

  // Financial scam
  const financeWords = ['bank details', 'credit card', 'transfer', 'payment', 'prize', 'lottery', 'won', 'winner', 'cash', 'reward', 'refund'];
  for (const w of financeWords) {
    if (lower.includes(w)) { threats.push(`Financial scam indicator: "${w}"`); score += 18; manipulations.push('💰 Financial Fraud'); break; }
  }

  // OTP fraud
  if (lower.includes('otp') && (lower.includes('share') || lower.includes('send') || lower.includes('call'))) {
    threats.push('OTP fraud attempt detected');
    score += 25;
    manipulations.push('🔑 OTP Theft');
  }

  // URL in message
  if (/https?:\/\/|bit\.ly|goo\.gl|tinyurl|click here/i.test(text)) {
    threats.push('Suspicious link detected in message');
    score += 15;
  }

  // Phone number
  if (/\+?\d{10,}/.test(text) && (lower.includes('call') || lower.includes('contact'))) {
    threats.push('Suspicious callback number');
    score += 10;
  }

  // Impersonation
  if (/bank|amazon|paypal|google|apple|microsoft|netflix/i.test(lower)) {
    threats.push('Brand impersonation detected');
    score += 12;
    manipulations.push('🎭 Impersonation');
  }

  // Emotional pressure
  if (lower.includes('dear') && (lower.includes('customer') || lower.includes('user'))) {
    threats.push('Generic greeting (common in phishing)');
    score += 8;
    manipulations.push('🎯 Social Engineering');
  }

  score = Math.min(score, 99);

  if (threats.length === 0) {
    return {
      score: 8,
      verdict: 'safe',
      threats: ['No scam indicators detected'],
      explanation: 'This message appears to be legitimate. No manipulation patterns, suspicious links, or scam indicators were found.',
      techniques: [],
      impact: 'None — message appears safe',
      protection: ['Always verify sender identity', 'Never share OTPs or passwords'],
    };
  }

  const verdict = score >= 80 ? 'critical' : score >= 50 ? 'dangerous' : score >= 25 ? 'suspicious' : 'safe';

  return {
    score,
    verdict: verdict as ScanResult['verdict'],
    threats,
    explanation: `AntiGravity NLP engine detected ${threats.length} scam indicators including ${manipulations.join(', ')}. This message uses psychological manipulation techniques to trick the recipient into taking dangerous action.`,
    techniques: manipulations.map(m => m.replace(/^[^\s]+\s/, '')),
    impact: 'Potential financial loss, identity theft, or account compromise',
    protection: [
      'Do not click any links in this message',
      'Do not call back unknown numbers',
      'Never share OTP, PIN, or passwords',
      'Contact your bank directly through official channels',
      'Report this message as spam',
    ],
  };
}

export default function SMSEmail() {
  const [mode, setMode] = useState<'sms' | 'email'>('sms');
  const [text, setText] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  const handleScan = useCallback(() => {
    if (!text.trim()) return;
    setResult(null);
    setIsScanning(true);
    setTimeout(() => {
      setResult(analyzeSMSEmail(text.trim()));
      setIsScanning(false);
    }, 2500);
  }, [text]);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
          <MessageSquareWarning className="text-neon-cyan" />
          SMS / EMAIL AI
        </h1>
        <p className="text-sm text-gray-500 font-mono mt-1">NLP-powered scam detection with manipulation analysis</p>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-2">
        {[
          { key: 'sms' as const, icon: Smartphone, label: 'SMS Analysis' },
          { key: 'email' as const, icon: Mail, label: 'Email Analysis' },
        ].map(m => (
          <button
            key={m.key}
            onClick={() => { setMode(m.key); setResult(null); }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-mono text-xs transition-all ${
              mode === m.key
                ? 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20'
                : 'glass text-gray-400 hover:text-white'
            }`}
          >
            <m.icon size={14} />
            {m.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <GlassCard>
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={mode === 'sms' ? 'Paste suspicious SMS message here...' : 'Paste suspicious email content here...'}
          rows={4}
          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono text-sm
            focus:outline-none focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/20 placeholder-gray-600 resize-none transition-all"
        />
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mt-3">
          <div className="flex flex-wrap gap-2">
            <span className="text-[10px] font-mono text-gray-600">EXAMPLES:</span>
            {sampleMessages.filter(s => s.type === mode || mode === 'email').slice(0, 3).map((s, i) => (
              <button
                key={i}
                onClick={() => { setText(s.text); setResult(null); }}
                className="text-[10px] font-mono text-neon-cyan/60 px-2 py-1 rounded-md bg-neon-cyan/5 border border-neon-cyan/10
                  hover:bg-neon-cyan/10 transition-all max-w-[200px] truncate"
              >
                {s.text.substring(0, 40)}...
              </button>
            ))}
          </div>
          <button
            onClick={handleScan}
            disabled={isScanning || !text.trim()}
            className="px-8 py-2.5 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-black font-orbitron font-bold text-xs
              hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all whitespace-nowrap"
          >
            {isScanning ? 'ANALYZING...' : 'ANALYZE MESSAGE'}
          </button>
        </div>
      </GlassCard>

      <ScanAnimation isScanning={isScanning} />

      <AnimatePresence>
        {result && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <VerdictBanner verdict={result.verdict} score={result.score} />

            {/* Manipulation Analysis */}
            {result.techniques.length > 0 && (
              <GlassCard neon="red">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-4 h-4 text-neon-red" />
                  <p className="text-xs font-mono uppercase tracking-wider text-neon-red">AntiGravity Intelligence — Manipulation Detection</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {result.techniques.map((tech, i) => (
                    <motion.div
                      key={i}
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-red-500/5 border border-red-500/20 rounded-xl p-4 text-center"
                    >
                      <p className="font-mono text-sm font-bold text-red-400">{tech}</p>
                      <ThreatGauge score={60 + Math.floor(Math.random() * 35)} size={80} label="" />
                    </motion.div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* NLP Analysis */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GlassCard>
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-4 h-4 text-orange-400" />
                  <p className="text-xs font-mono uppercase tracking-wider text-gray-400">Scam Indicators</p>
                </div>
                <div className="space-y-2">
                  {result.threats.map((t, i) => (
                    <motion.div
                      key={i}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-2 text-sm"
                    >
                      <Zap className="w-3 h-3 text-orange-400 mt-1 flex-shrink-0" />
                      <span className="text-gray-300">{t}</span>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard neon="purple">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-4 h-4 text-neon-purple" />
                  <p className="text-xs font-mono uppercase tracking-wider text-gray-400">AI Explanation</p>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mb-4">{result.explanation}</p>
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase mb-2">Protection Steps</p>
                  {result.protection.map((p, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-gray-400 mb-1">
                      <span className="text-neon-green">→</span>
                      <span>{p}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* Highlighted Text */}
            <GlassCard>
              <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider mb-3">Analyzed Content — Highlighted Risks</p>
              <div className="bg-black/30 rounded-xl p-4">
                <p className="text-sm font-mono text-gray-400 leading-relaxed">
                  {text.split(/(\s+)/).map((word, i) => {
                    const isRisky = /immediately|urgent|compromised|bank|prize|won|click|verify|suspend|otp|call|details|free|claim/i.test(word);
                    return isRisky ? (
                      <span key={i} className="text-neon-red bg-red-500/10 px-1 rounded">{word}</span>
                    ) : (
                      <span key={i}>{word}</span>
                    );
                  })}
                </p>
              </div>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
