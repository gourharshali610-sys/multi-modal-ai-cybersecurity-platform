// Real client-side scam analyzer that scores actual transcripts.
// No more hard-coded fake values — every score is derived from the text.

export interface VoiceAnalysis {
  risk: number;
  verdict: 'SAFE' | 'SUSPICIOUS' | 'SCAM' | 'CRITICAL';
  emotions: { fear: number; urgency: number; authority: number; pressure: number };
  keywords: string[];
  matchedSignals: { category: string; matches: string[]; score: number }[];
  reasoning: string[];
}

// Pattern dictionaries — each match contributes weighted risk
const PATTERNS = {
  fear: {
    weight: 1.2,
    keywords: [
      'arrest', 'arrested', 'warrant', 'police', 'jail', 'prison', 'fbi', 'cbi', 'irs',
      'frozen', 'blocked', 'suspended', 'closed', 'terminated', 'penalty', 'fine',
      'legal action', 'lawsuit', 'criminal', 'fraud charge', 'investigation',
      'virus', 'hacked', 'compromised', 'breach', 'stolen', 'malware',
    ],
  },
  urgency: {
    weight: 1.1,
    keywords: [
      'immediately', 'right now', 'right away', 'urgent', 'urgently', 'asap',
      'within', 'minutes', 'hours', 'expire', 'expires', 'expiring', 'last chance',
      'final notice', 'today only', 'before it', "don't delay", 'act now',
      'limited time', 'hurry', 'quickly',
    ],
  },
  authority: {
    weight: 1.0,
    keywords: [
      'microsoft', 'apple', 'google', 'amazon', 'paypal', 'state bank', 'sbi',
      'reserve bank', 'rbi', 'income tax', 'tax department', 'aadhaar', 'uidai',
      'social security', 'medicare', 'government', 'department', 'official',
      'authority', 'technical support', 'tech support', 'customer service',
      'security team', 'fraud department', 'verification team',
    ],
  },
  credentials: {
    weight: 1.5,
    keywords: [
      'otp', 'one time password', 'pin', 'cvv', 'password', 'passcode',
      'aadhaar number', 'pan number', 'social security number', 'ssn',
      'card number', 'account number', 'credit card', 'debit card',
      'username', 'login credentials', 'security code', 'verification code',
    ],
  },
  payment: {
    weight: 1.4,
    keywords: [
      'gift card', 'gift cards', 'itunes', 'google play', 'amazon card',
      'wire transfer', 'western union', 'moneygram', 'bitcoin', 'crypto',
      'cryptocurrency', 'send money', 'transfer money', 'pay now', 'refund fee',
      'processing fee', 'shipping fee', 'tax fee', 'release fee',
    ],
  },
  remoteAccess: {
    weight: 1.6,
    keywords: [
      'remote access', 'remote control', 'teamviewer', 'anydesk', 'quick assist',
      'install software', 'download software', 'screen share', 'give me access',
      'connect to your computer', 'control your computer',
    ],
  },
  pressure: {
    weight: 1.0,
    keywords: [
      "don't tell", 'do not tell', 'keep this private', 'confidential', 'secret',
      'between us', "don't hang up", 'stay on the line', 'do not disconnect',
      'must comply', 'no choice', 'mandatory', 'compulsory', 'or else',
      'consequence', 'face consequences',
    ],
  },
};

const SAFE_INDICATORS = [
  'no rush', 'at your convenience', 'when you have time', 'visit our website',
  'call us back', 'visit the branch', 'come to the office', 'no pressure',
  'optional', 'just informing', 'just letting you know', 'whenever you like',
  'feel free to', 'you can also',
];

function countMatches(text: string, keywords: string[]): string[] {
  const lower = text.toLowerCase();
  const found: string[] = [];
  for (const kw of keywords) {
    if (lower.includes(kw)) found.push(kw);
  }
  return found;
}

export function analyzeTranscript(transcript: string): VoiceAnalysis {
  const text = transcript.trim();
  const lower = text.toLowerCase();
  const wordCount = text.split(/\s+/).filter(Boolean).length;

  // Edge case: empty or very short transcript
  if (wordCount < 3) {
    return {
      risk: 0,
      verdict: 'SAFE',
      emotions: { fear: 0, urgency: 0, authority: 0, pressure: 0 },
      keywords: [],
      matchedSignals: [],
      reasoning: ['Transcript too short to analyze meaningfully.'],
    };
  }

  // Count matches per category
  const fearMatches = countMatches(lower, PATTERNS.fear.keywords);
  const urgencyMatches = countMatches(lower, PATTERNS.urgency.keywords);
  const authorityMatches = countMatches(lower, PATTERNS.authority.keywords);
  const credentialMatches = countMatches(lower, PATTERNS.credentials.keywords);
  const paymentMatches = countMatches(lower, PATTERNS.payment.keywords);
  const remoteMatches = countMatches(lower, PATTERNS.remoteAccess.keywords);
  const pressureMatches = countMatches(lower, PATTERNS.pressure.keywords);
  const safeMatches = countMatches(lower, SAFE_INDICATORS);

  // Density-based scoring (matches per 50 words baseline)
  const densityFactor = Math.max(1, 50 / Math.max(wordCount, 10));

  const fearScore = Math.min(100, fearMatches.length * 22 * PATTERNS.fear.weight * Math.sqrt(densityFactor));
  const urgencyScore = Math.min(100, urgencyMatches.length * 24 * PATTERNS.urgency.weight * Math.sqrt(densityFactor));
  const authorityScore = Math.min(100, authorityMatches.length * 28 * PATTERNS.authority.weight);
  const pressureScore = Math.min(100, (pressureMatches.length * 25 + credentialMatches.length * 15 + paymentMatches.length * 15) * Math.sqrt(densityFactor));

  // Overall risk = weighted sum of all signals
  const rawRisk =
    fearMatches.length * 8 +
    urgencyMatches.length * 7 +
    authorityMatches.length * 6 +
    credentialMatches.length * 14 +
    paymentMatches.length * 13 +
    remoteMatches.length * 16 +
    pressureMatches.length * 9;

  let risk = Math.min(99, Math.round(rawRisk));

  // Reduce risk if safe indicators present and no high-weight scam signals
  if (safeMatches.length > 0 && credentialMatches.length === 0 && remoteMatches.length === 0) {
    risk = Math.max(0, risk - safeMatches.length * 15);
  }

  // Boost: combination of authority + credentials/payment = almost certainly scam
  if (authorityMatches.length > 0 && (credentialMatches.length > 0 || paymentMatches.length > 0 || remoteMatches.length > 0)) {
    risk = Math.min(99, risk + 25);
  }

  // Boost: fear + urgency combo
  if (fearMatches.length >= 2 && urgencyMatches.length >= 1) {
    risk = Math.min(99, risk + 10);
  }

  const verdict: VoiceAnalysis['verdict'] =
    risk >= 80 ? 'CRITICAL' : risk >= 55 ? 'SCAM' : risk >= 25 ? 'SUSPICIOUS' : 'SAFE';

  // Build reasoning
  const reasoning: string[] = [];
  if (fearMatches.length > 0) reasoning.push(`Detected ${fearMatches.length} fear/threat keyword(s): ${fearMatches.slice(0, 3).join(', ')}.`);
  if (urgencyMatches.length > 0) reasoning.push(`Detected ${urgencyMatches.length} urgency cue(s): ${urgencyMatches.slice(0, 3).join(', ')}.`);
  if (authorityMatches.length > 0) reasoning.push(`Impersonating known authority/brand: ${authorityMatches.slice(0, 3).join(', ')}.`);
  if (credentialMatches.length > 0) reasoning.push(`Requesting sensitive credentials: ${credentialMatches.slice(0, 3).join(', ')}.`);
  if (paymentMatches.length > 0) reasoning.push(`Requesting unusual payment method: ${paymentMatches.slice(0, 3).join(', ')}.`);
  if (remoteMatches.length > 0) reasoning.push(`Requesting remote computer access — extremely high-risk indicator.`);
  if (pressureMatches.length > 0) reasoning.push(`Using psychological pressure tactics: ${pressureMatches.slice(0, 3).join(', ')}.`);
  if (safeMatches.length > 0 && risk < 30) reasoning.push(`Contains neutral/non-coercive language (${safeMatches.length} indicator${safeMatches.length > 1 ? 's' : ''}).`);
  if (reasoning.length === 0) reasoning.push('No scam patterns detected in the transcript.');

  const matchedSignals = [
    { category: 'Fear/Threat', matches: fearMatches, score: Math.round(fearScore) },
    { category: 'Urgency', matches: urgencyMatches, score: Math.round(urgencyScore) },
    { category: 'Authority Impersonation', matches: authorityMatches, score: Math.round(authorityScore) },
    { category: 'Credential Request', matches: credentialMatches, score: Math.min(100, credentialMatches.length * 35) },
    { category: 'Payment Demand', matches: paymentMatches, score: Math.min(100, paymentMatches.length * 30) },
    { category: 'Remote Access', matches: remoteMatches, score: Math.min(100, remoteMatches.length * 40) },
    { category: 'Pressure Tactics', matches: pressureMatches, score: Math.round(pressureScore) },
  ].filter(s => s.matches.length > 0);

  const keywords = [
    ...new Set([
      ...fearMatches,
      ...urgencyMatches,
      ...authorityMatches,
      ...credentialMatches,
      ...paymentMatches,
      ...remoteMatches,
      ...pressureMatches,
    ]),
  ].slice(0, 10);

  return {
    risk,
    verdict,
    emotions: {
      fear: Math.round(fearScore),
      urgency: Math.round(urgencyScore),
      authority: Math.round(authorityScore),
      pressure: Math.round(pressureScore),
    },
    keywords,
    matchedSignals,
    reasoning,
  };
}
