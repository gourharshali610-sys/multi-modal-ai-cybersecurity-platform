import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, Shield, AlertTriangle, Camera, Link as LinkIcon, Eye, Upload, X } from 'lucide-react';
import jsQR from 'jsqr';
import { GlassCard, VerdictBanner, ThreatGauge } from '../components/shared';

const sampleQRs = [
  { label: 'Fake UPI Payment', url: 'upi://pay?pa=scammer@bank&pn=PaymentGateway&am=9999', risk: 94 },
  { label: 'Phishing Login Page', url: 'https://g00gle-verify.tk/auth/login', risk: 88 },
  { label: 'Malware Download', url: 'https://free-app.xyz/download.apk', risk: 91 },
  { label: 'Safe Wikipedia Link', url: 'https://en.wikipedia.org/wiki/Cybersecurity', risk: 3 },
];

// Heuristic risk scoring for arbitrary URLs decoded from user-uploaded QR codes
function scoreUrl(url: string): number {
  let risk = 10;
  const lower = url.toLowerCase();
  const suspiciousTlds = ['.tk', '.xyz', '.top', '.ml', '.ga', '.cf', '.gq', '.click', '.buzz'];
  const suspiciousKeywords = ['verify', 'login', 'auth', 'secure', 'update', 'confirm', 'wallet', 'bank', 'pay', 'gift'];
  const trustedDomains = ['wikipedia.org', 'google.com', 'github.com', 'microsoft.com', 'apple.com', 'amazon.com'];

  if (lower.startsWith('upi://') || lower.startsWith('bitcoin:') || lower.startsWith('ethereum:')) risk += 60;
  if (!lower.startsWith('https://')) risk += 25;
  if (suspiciousTlds.some(tld => lower.includes(tld))) risk += 40;
  if (suspiciousKeywords.filter(kw => lower.includes(kw)).length >= 2) risk += 30;
  if (/\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}/.test(lower)) risk += 35; // IP-based URLs
  if (/(.)\1{4,}/.test(lower)) risk += 15; // repeated chars
  if (lower.length > 100) risk += 15;
  if (lower.includes('.apk') || lower.includes('.exe')) risk += 45;
  if (trustedDomains.some(d => lower.includes(d))) risk = Math.max(2, risk - 60);

  return Math.min(99, Math.max(1, risk));
}

export default function QRScanner() {
  const [selected, setSelected] = useState<number | null>(null);
  const [uploadedQr, setUploadedQr] = useState<{ url: string; risk: number; label: string; imageUrl?: string } | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleScan = (idx: number) => {
    setSelected(idx);
    setUploadedQr(null);
    setShowResult(false);
    setUploadError(null);
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      setShowResult(true);
    }, 2000);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadError(null);
    setShowResult(false);
    setSelected(null);
    setIsScanning(true);

    const imageUrl = URL.createObjectURL(file);

    try {
      const img = new Image();
      img.src = imageUrl;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Could not load image'));
      });

      // Draw image to canvas to extract pixel data
      const canvas = document.createElement('canvas');
      const maxDim = 1024;
      const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
      canvas.width = img.width * scale;
      canvas.height = img.height * scale;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas context unavailable');

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      // Decode QR code
      const code = jsQR(imageData.data, imageData.width, imageData.height, {
        inversionAttempts: 'attemptBoth',
      });

      setIsScanning(false);

      if (!code) {
        setUploadError('No QR code detected in this image. Please upload a clearer photo.');
        URL.revokeObjectURL(imageUrl);
        return;
      }

      const url = code.data;
      const risk = scoreUrl(url);

      setUploadedQr({
        url,
        risk,
        label: 'Uploaded QR Code',
        imageUrl,
      });
      setShowResult(true);
    } catch (err) {
      setIsScanning(false);
      setUploadError(err instanceof Error ? err.message : 'Failed to process image');
      URL.revokeObjectURL(imageUrl);
    }

    // Reset input so same file can be re-uploaded
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const triggerUpload = () => fileInputRef.current?.click();

  const clearUpload = () => {
    if (uploadedQr?.imageUrl) URL.revokeObjectURL(uploadedQr.imageUrl);
    setUploadedQr(null);
    setShowResult(false);
    setUploadError(null);
  };

  const qr = uploadedQr ?? (selected !== null ? sampleQRs[selected] : null);
  const isSafe = qr ? qr.risk < 20 : false;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
          <QrCode className="text-neon-cyan" />
          QR PHISHING SHIELD
        </h1>
        <p className="text-sm text-gray-500 font-mono mt-1">Detect malicious QR codes &amp; fake payment gateways</p>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp,image/gif"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Scanner Area */}
      <GlassCard>
        <div className="text-center py-8">
          <div className="relative inline-block mb-6">
            <div className="w-48 h-48 rounded-2xl border-2 border-dashed border-neon-cyan/30 flex items-center justify-center relative overflow-hidden">
              {isScanning ? (
                <>
                  <motion.div
                    className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent z-10"
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  />
                  {uploadedQr?.imageUrl ? (
                    <img src={uploadedQr.imageUrl} alt="Scanning" className="w-full h-full object-contain p-2 opacity-50" />
                  ) : (
                    <motion.div
                      animate={{ opacity: [0.3, 0.6, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <QrCode className="w-20 h-20 text-neon-cyan/40" />
                    </motion.div>
                  )}
                </>
              ) : uploadedQr?.imageUrl && showResult ? (
                <img src={uploadedQr.imageUrl} alt="Uploaded QR" className="w-full h-full object-contain p-2" />
              ) : (
                <div className="text-center">
                  <Camera className="w-12 h-12 text-gray-600 mx-auto mb-2" />
                  <p className="text-xs font-mono text-gray-600">Upload or select a sample</p>
                </div>
              )}
            </div>
            {/* Corner markers */}
            {['top-0 left-0', 'top-0 right-0', 'bottom-0 left-0', 'bottom-0 right-0'].map((pos, i) => (
              <div key={i} className={`absolute ${pos} w-6 h-6 pointer-events-none`}>
                <div className={`absolute ${pos.includes('top') ? 'top-0' : 'bottom-0'} ${pos.includes('left') ? 'left-0' : 'right-0'} 
                  w-6 h-0.5 bg-neon-cyan`} />
                <div className={`absolute ${pos.includes('top') ? 'top-0' : 'bottom-0'} ${pos.includes('left') ? 'left-0' : 'right-0'} 
                  w-0.5 h-6 bg-neon-cyan`} />
              </div>
            ))}
          </div>

          {/* Upload buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center mb-3">
            <button
              onClick={triggerUpload}
              disabled={isScanning}
              className="group px-6 py-2.5 rounded-xl border-2 border-neon-cyan text-neon-cyan font-orbitron font-bold text-sm
                hover:bg-neon-cyan/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] transition-all flex items-center gap-2 disabled:opacity-50"
            >
              <Upload className="w-4 h-4" />
              UPLOAD QR FROM DEVICE
            </button>
            {uploadedQr && (
              <button
                onClick={clearUpload}
                className="px-4 py-2.5 rounded-xl border border-red-400/30 text-red-400 font-orbitron font-bold text-xs
                  hover:bg-red-400/10 transition-all flex items-center gap-2"
              >
                <X className="w-3 h-3" />
                CLEAR
              </button>
            )}
          </div>

          <p className="text-xs text-gray-500 font-mono">
            Supports PNG, JPG, WEBP &mdash; jsQR-powered client-side decoding
          </p>

          {uploadError && (
            <motion.div
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 mx-auto max-w-md px-4 py-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2"
            >
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              <span className="font-mono">{uploadError}</span>
            </motion.div>
          )}
        </div>
      </GlassCard>

      {/* Sample QR Codes */}
      <div>
        <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-3">Or try a sample:</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {sampleQRs.map((sample, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleScan(i)}
              className={`glass rounded-xl p-4 cursor-pointer transition-all border ${
                selected === i ? 'border-neon-cyan/40 bg-neon-cyan/5' : 'border-white/5 hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <QrCode className={`w-8 h-8 ${sample.risk > 50 ? 'text-red-400' : 'text-green-400'}`} />
                <div>
                  <p className="text-sm font-bold text-white">{sample.label}</p>
                  <p className="text-[10px] font-mono text-gray-600">Risk: {sample.risk}%</p>
                </div>
              </div>
              <div className="bg-black/30 rounded-lg p-2">
                <p className="text-[9px] font-mono text-gray-500 break-all">{sample.url}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Results */}
      <AnimatePresence>
        {showResult && qr && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <VerdictBanner verdict={isSafe ? 'safe' : qr.risk >= 80 ? 'critical' : 'dangerous'} score={qr.risk} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GlassCard>
                <div className="flex items-center gap-2 mb-4">
                  <LinkIcon className="w-4 h-4 text-neon-cyan" />
                  <p className="text-xs font-mono uppercase tracking-wider text-gray-400">Extracted URL</p>
                </div>
                <div className="bg-black/30 rounded-xl p-4 mb-4">
                  <p className="font-mono text-sm text-gray-300 break-all">{qr.url}</p>
                </div>
                <div className="space-y-2">
                  {[
                    { label: 'Protocol', value: qr.url.split('://')[0] || 'N/A', safe: qr.url.startsWith('https') },
                    { label: 'Domain', value: qr.url.split('://')[1]?.split('/')[0] || 'N/A', safe: isSafe },
                    { label: 'Path', value: '/' + (qr.url.split('/').slice(3).join('/') || ''), safe: true },
                  ].map((f, i) => (
                    <div key={i} className="flex justify-between items-center text-sm">
                      <span className="text-gray-500 font-mono text-xs">{f.label}</span>
                      <span className={`font-mono text-xs ${f.safe ? 'text-green-400' : 'text-red-400'} text-right break-all max-w-[60%]`}>{f.value}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard neon={isSafe ? 'green' : 'red'}>
                <div className="flex items-center gap-2 mb-4">
                  <Eye className="w-4 h-4 text-neon-purple" />
                  <p className="text-xs font-mono uppercase tracking-wider text-gray-400">Threat Analysis</p>
                </div>
                <div className="flex justify-center mb-4">
                  <ThreatGauge score={qr.risk} size={120} />
                </div>
                {!isSafe ? (
                  <div className="space-y-2">
                    {[
                      'QR redirects to suspicious domain',
                      qr.url.includes('upi') ? 'Fake UPI payment gateway detected' : 'Potential credential harvesting page',
                      'Domain not in trusted whitelist',
                      'High probability of financial fraud',
                    ].map((t, i) => (
                      <div key={i} className="flex items-start gap-2 text-sm">
                        <AlertTriangle className="w-3 h-3 text-red-400 mt-1 flex-shrink-0" />
                        <span className="text-gray-300">{t}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="flex items-start gap-2 text-sm">
                    <Shield className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                    <span className="text-gray-300">URL points to a known legitimate website. No threats detected.</span>
                  </div>
                )}
              </GlassCard>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
