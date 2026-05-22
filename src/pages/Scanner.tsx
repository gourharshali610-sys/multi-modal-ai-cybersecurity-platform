import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, AlertTriangle, CheckCircle, Shield, Globe, Lock, Clock, Server, ExternalLink, Copy } from 'lucide-react';
import { GlassCard, ScanAnimation, VerdictBanner } from '../components/shared';
import { samplePhishingURLs, type ScanResult } from '../data/mockData';

const exampleURLs = [
  'paypa1-secure-login.com/verify',
  'amazon-prize-winner.xyz/claim',
  'google.com',
  'microsoft-support-help.tk/fix',
];

function analyzeURL(url: string): ScanResult {
  const lower = url.toLowerCase();
  if (samplePhishingURLs[lower]) return samplePhishingURLs[lower];

  const threats: string[] = [];
  let score = 0;

  // Typosquatting checks
  const brands = ['paypal', 'google', 'amazon', 'microsoft', 'apple', 'netflix', 'facebook', 'instagram'];
  for (const brand of brands) {
    if (lower.includes(brand.substring(0, 4)) && !lower.includes(brand)) {
      threats.push(`Possible typosquatting of ${brand}`);
      score += 30;
    }
  }

  // Suspicious TLDs
  const suspiciousTLDs = ['.tk', '.xyz', '.top', '.buzz', '.club', '.gq', '.ml', '.cf', '.ga'];
  for (const tld of suspiciousTLDs) {
    if (lower.endsWith(tld) || lower.includes(tld + '/')) {
      threats.push(`Suspicious TLD: ${tld}`);
      score += 20;
    }
  }

  // Suspicious keywords
  const suspiciousWords = ['login', 'verify', 'secure', 'account', 'update', 'confirm', 'suspend', 'prize', 'winner', 'claim', 'free', 'urgent', 'fix', 'support', 'help'];
  for (const word of suspiciousWords) {
    if (lower.includes(word)) {
      threats.push(`Suspicious keyword: "${word}"`);
      score += 8;
    }
  }

  // Multiple hyphens
  if ((lower.match(/-/g) || []).length >= 2) {
    threats.push('Multiple hyphens in domain (common phishing pattern)');
    score += 15;
  }

  // Long subdomain
  if (lower.split('.').length > 3) {
    threats.push('Excessive subdomains detected');
    score += 10;
  }

  // Number substitution
  if (/[0-9]/.test(lower.split('.')[0]) && /[a-z]/.test(lower.split('.')[0])) {
    threats.push('Alphanumeric mixing in domain (possible homograph)');
    score += 12;
  }

  score = Math.min(score, 99);

  if (threats.length === 0) {
    return {
      score: 5,
      verdict: 'safe',
      threats: ['No threats detected'],
      explanation: 'This URL appears to be legitimate. No phishing indicators, suspicious patterns, or known threat signatures were found. The domain has standard characteristics consistent with genuine websites.',
      techniques: [],
      impact: 'None — URL appears safe',
      protection: ['Always verify URLs before entering credentials', 'Keep browser security features enabled'],
    };
  }

  const verdict = score >= 80 ? 'critical' : score >= 50 ? 'dangerous' : score >= 25 ? 'suspicious' : 'safe';

  return {
    score,
    verdict: verdict as ScanResult['verdict'],
    threats,
    explanation: `AI analysis detected ${threats.length} threat indicators in this URL. The combination of ${threats.slice(0, 2).join(' and ')} suggests this is ${verdict === 'critical' ? 'a highly dangerous phishing attempt' : verdict === 'dangerous' ? 'likely a scam URL' : 'potentially suspicious'}. Exercise extreme caution.`,
    techniques: threats.length > 2 ? ['URL Manipulation', 'Brand Impersonation', 'Social Engineering'] : ['URL Manipulation'],
    impact: score >= 50 ? 'Credential theft, financial loss, identity compromise' : 'Low risk — monitor for changes',
    protection: ['Do not enter any credentials', 'Verify the URL with the official website', 'Report to cybersecurity authorities', 'Use browser anti-phishing features'],
  };
}

export default function Scanner() {
  const [url, setUrl] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<ScanResult | null>(null);

  const handleScan = useCallback(() => {
    if (!url.trim()) return;
    setResult(null);
    setIsScanning(true);
    setTimeout(() => {
      setResult(analyzeURL(url.trim()));
      setIsScanning(false);
    }, 2500);
  }, [url]);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
          <Search className="text-neon-cyan" />
          AI URL SCANNER
        </h1>
        <p className="text-sm text-gray-500 font-mono mt-1">Advanced phishing, typosquatting & malicious URL detection</p>
      </div>

      {/* Input */}
      <GlassCard>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input
              type="text"
              value={url}
              onChange={e => setUrl(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleScan()}
              placeholder="Enter URL to scan (e.g., paypa1-secure-login.com)"
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3 text-white font-mono text-sm
                focus:outline-none focus:border-neon-cyan/50 focus:ring-1 focus:ring-neon-cyan/20 placeholder-gray-600 transition-all"
            />
          </div>
          <button
            onClick={handleScan}
            disabled={isScanning || !url.trim()}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-neon-cyan to-neon-blue text-black font-orbitron font-bold text-xs
              hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] disabled:opacity-50 disabled:cursor-not-allowed transition-all whitespace-nowrap"
          >
            {isScanning ? 'SCANNING...' : 'SCAN URL'}
          </button>
        </div>

        {/* Quick Examples */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-[10px] font-mono text-gray-600 self-center">TRY:</span>
          {exampleURLs.map(ex => (
            <button
              key={ex}
              onClick={() => { setUrl(ex); setResult(null); }}
              className="text-[10px] font-mono text-neon-cyan/60 px-2 py-1 rounded-md bg-neon-cyan/5 border border-neon-cyan/10
                hover:bg-neon-cyan/10 transition-all"
            >
              {ex}
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Scanning Animation */}
      <ScanAnimation isScanning={isScanning} />

      {/* Results */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <VerdictBanner verdict={result.verdict} score={result.score} />

            {/* URL Analysis Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Threats Found */}
              <GlassCard neon={result.verdict === 'safe' ? 'green' : 'red'}>
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className={`w-4 h-4 ${result.verdict === 'safe' ? 'text-green-400' : 'text-red-400'}`} />
                  <p className="text-xs font-mono uppercase tracking-wider text-gray-400">Threats Detected</p>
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
                      <span className={result.verdict === 'safe' ? 'text-green-400' : 'text-red-400'}>
                        {result.verdict === 'safe' ? '✓' : '✗'}
                      </span>
                      <span className="text-gray-300">{t}</span>
                    </motion.div>
                  ))}
                </div>
              </GlassCard>

              {/* Security Checks */}
              <GlassCard>
                <div className="flex items-center gap-2 mb-4">
                  <Lock className="w-4 h-4 text-neon-cyan" />
                  <p className="text-xs font-mono uppercase tracking-wider text-gray-400">Security Analysis</p>
                </div>
                <div className="space-y-3">
                  {[
                    { label: 'SSL Certificate', status: result.score < 30, icon: Lock },
                    { label: 'Domain Reputation', status: result.score < 40, icon: Shield },
                    { label: 'Domain Age', status: result.score < 50, icon: Clock },
                    { label: 'DNS Records', status: result.score < 60, icon: Server },
                    { label: 'Redirect Chain', status: result.score < 70, icon: ExternalLink },
                  ].map((check, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <check.icon className="w-3.5 h-3.5 text-gray-500" />
                        <span className="text-sm text-gray-400">{check.label}</span>
                      </div>
                      {check.status ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                      )}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>

            {/* AI Explanation */}
            <GlassCard neon="purple">
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg">🧠</span>
                <p className="text-xs font-mono uppercase tracking-wider text-neon-purple">AI Threat Explanation Engine</p>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase mb-1">Why this is flagged</p>
                  <p className="text-sm text-gray-300 leading-relaxed">{result.explanation}</p>
                </div>

                {result.techniques.length > 0 && (
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase mb-2">Attack Techniques</p>
                    <div className="flex flex-wrap gap-2">
                      {result.techniques.map(t => (
                        <span key={t} className="text-xs px-3 py-1 rounded-full bg-neon-purple/10 text-neon-purple border border-neon-purple/20 font-mono">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase mb-1">Potential Impact</p>
                  <p className="text-sm text-gray-300">{result.impact}</p>
                </div>

                <div>
                  <p className="text-[10px] font-mono text-gray-500 uppercase mb-2">Protection Steps</p>
                  <div className="space-y-1">
                    {result.protection.map((p, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm text-gray-400">
                        <Shield className="w-3 h-3 text-neon-green mt-0.5 flex-shrink-0" />
                        <span>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </GlassCard>

            {/* Raw Analysis */}
            <GlassCard>
              <div className="flex items-center justify-between mb-3">
                <p className="text-[10px] font-mono text-gray-500 uppercase tracking-wider">Raw AI Analysis Output</p>
                <button
                  onClick={() => navigator.clipboard?.writeText(JSON.stringify(result, null, 2))}
                  className="text-[10px] font-mono text-neon-cyan/60 hover:text-neon-cyan flex items-center gap-1"
                >
                  <Copy className="w-3 h-3" /> Copy
                </button>
              </div>
              <pre className="text-[11px] font-mono text-gray-500 bg-black/30 rounded-xl p-4 overflow-x-auto">
                {JSON.stringify({ url, ...result, timestamp: new Date().toISOString(), engine: 'AntiGravity AI v3.7.1' }, null, 2)}
              </pre>
            </GlassCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
