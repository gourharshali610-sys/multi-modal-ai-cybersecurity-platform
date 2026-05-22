export interface ThreatAlert {
  id: string;
  type: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  message: string;
  timestamp: string;
  source: string;
}

export interface ScanResult {
  score: number;
  verdict: 'safe' | 'suspicious' | 'dangerous' | 'critical';
  threats: string[];
  explanation: string;
  techniques: string[];
  impact: string;
  protection: string[];
}

export const liveAlerts: ThreatAlert[] = [
  { id: '1', type: 'Phishing', severity: 'critical', message: 'Credential harvesting page detected: paypa1-secure.com', timestamp: '2s ago', source: 'URL Scanner' },
  { id: '2', type: 'SMS Scam', severity: 'high', message: 'OTP fraud attempt intercepted from +91-XXX', timestamp: '15s ago', source: 'SMS Shield' },
  { id: '3', type: 'Deepfake', severity: 'critical', message: 'Synthetic voice detected in VoIP call', timestamp: '32s ago', source: 'Voice AI' },
  { id: '4', type: 'QR Attack', severity: 'high', message: 'Malicious QR code redirecting to fake UPI gateway', timestamp: '45s ago', source: 'QR Guard' },
  { id: '5', type: 'Clone Site', severity: 'medium', message: 'Brand impersonation: Amazon login page clone', timestamp: '1m ago', source: 'Vision AI' },
  { id: '6', type: 'Social Eng.', severity: 'high', message: 'Fear-based manipulation pattern in email', timestamp: '2m ago', source: 'NLP Engine' },
  { id: '7', type: 'Malware', severity: 'critical', message: 'Trojan dropper URL in WhatsApp message', timestamp: '3m ago', source: 'URL Scanner' },
  { id: '8', type: 'Phishing', severity: 'medium', message: 'Typosquatting domain: gooogle-auth.com', timestamp: '4m ago', source: 'DNS Intel' },
];

export const threatStats = {
  totalScanned: 2847392,
  threatsBlocked: 48293,
  activeMonitors: 12847,
  aiAccuracy: 99.7,
};

export const threatCategories = [
  { name: 'Phishing URLs', count: 18420, change: +12.3 },
  { name: 'SMS Scams', count: 9847, change: +8.7 },
  { name: 'Email Fraud', count: 7632, change: -3.2 },
  { name: 'QR Attacks', count: 3291, change: +45.1 },
  { name: 'Deepfakes', count: 2103, change: +67.8 },
  { name: 'Clone Sites', count: 4829, change: +22.4 },
  { name: 'Voice Scams', count: 2171, change: +31.5 },
];

export const timelineData = [
  { time: '00:00', threats: 120, blocked: 118 },
  { time: '04:00', threats: 85, blocked: 84 },
  { time: '08:00', threats: 230, blocked: 227 },
  { time: '12:00', threats: 340, blocked: 336 },
  { time: '16:00', threats: 410, blocked: 405 },
  { time: '20:00', threats: 290, blocked: 287 },
  { time: '23:59', threats: 180, blocked: 178 },
];

export const geoThreats = [
  { country: 'United States', lat: 38.9, lng: -77.0, threats: 8420 },
  { country: 'Russia', lat: 55.7, lng: 37.6, threats: 12340 },
  { country: 'China', lat: 39.9, lng: 116.4, threats: 9870 },
  { country: 'India', lat: 28.6, lng: 77.2, threats: 6540 },
  { country: 'Nigeria', lat: 9.0, lng: 7.5, threats: 7890 },
  { country: 'Brazil', lat: -15.8, lng: -47.9, threats: 4320 },
  { country: 'North Korea', lat: 39.0, lng: 125.7, threats: 3210 },
  { country: 'Iran', lat: 35.7, lng: 51.4, threats: 2890 },
  { country: 'Romania', lat: 44.4, lng: 26.1, threats: 2100 },
  { country: 'Ukraine', lat: 50.4, lng: 30.5, threats: 1980 },
];

export const targetedBrands = [
  { name: 'PayPal', attacks: 4829, icon: '💳' },
  { name: 'Amazon', attacks: 3921, icon: '📦' },
  { name: 'Microsoft', attacks: 3547, icon: '🪟' },
  { name: 'Google', attacks: 3102, icon: '🔍' },
  { name: 'Apple', attacks: 2847, icon: '🍎' },
  { name: 'Netflix', attacks: 2341, icon: '🎬' },
  { name: 'Bank of America', attacks: 2103, icon: '🏦' },
  { name: 'WhatsApp', attacks: 1892, icon: '💬' },
];

export const samplePhishingURLs: Record<string, ScanResult> = {
  'paypa1-secure-login.com/verify': {
    score: 96,
    verdict: 'critical',
    threats: ['Typosquatting (paypa1 → paypal)', 'Credential Harvesting', 'Fake SSL Certificate', 'Domain Age: 2 days', 'Suspicious TLD pattern'],
    explanation: 'This URL impersonates PayPal using character substitution (l→1). The domain was registered 2 days ago with a privacy-protected registrar. It contains a login form designed to steal credentials. The SSL certificate is self-signed and does not match PayPal\'s legitimate certificate chain.',
    techniques: ['Typosquatting', 'Homograph Attack', 'Credential Phishing', 'SSL Spoofing'],
    impact: 'Financial account takeover, identity theft, unauthorized transactions up to account balance',
    protection: ['Never click links from unknown sources', 'Always verify the URL matches the official domain', 'Enable 2FA on financial accounts', 'Use a password manager to detect fake sites'],
  },
  'amazon-prize-winner.xyz/claim': {
    score: 89,
    verdict: 'dangerous',
    threats: ['Fake Prize/Lottery Scam', 'Suspicious TLD (.xyz)', 'No legitimate Amazon association', 'Data harvesting form detected'],
    explanation: 'This URL uses Amazon\'s brand name in a deceptive domain with a suspicious .xyz TLD. It promises fake prizes to lure users into providing personal and financial information. Amazon does not use third-party domains for prize notifications.',
    techniques: ['Brand Impersonation', 'Social Engineering', 'Prize Scam', 'Data Harvesting'],
    impact: 'Personal data theft, credit card fraud, identity theft',
    protection: ['Amazon never asks winners to pay fees', 'Check official Amazon notifications in your account', 'Report suspicious URLs to Amazon', 'Never provide SSN or bank details on unknown sites'],
  },
};

export const sampleSMS: Record<string, ScanResult> = {
  'Your account has been compromised! Click here immediately to secure it: bit.ly/3xK9mN2': {
    score: 92,
    verdict: 'critical',
    threats: ['Urgency Manipulation', 'Shortened URL Hiding Destination', 'Fear-based Social Engineering', 'Account Compromise Claim'],
    explanation: 'This SMS uses fear and urgency to manipulate the recipient into clicking a shortened URL. Legitimate services never send account security alerts via SMS with shortened URLs. The message creates artificial pressure by claiming immediate compromise.',
    techniques: ['Fear Manipulation', 'Urgency Attack', 'URL Obfuscation', 'Pretexting'],
    impact: 'Account takeover, credential theft, malware installation',
    protection: ['Never click shortened URLs in SMS', 'Contact your bank directly through official channels', 'Enable SMS filtering on your device', 'Report the number to your carrier'],
  },
  'Congratulations! You won Rs.50,00,000 in our lucky draw. Send your bank details to claim.': {
    score: 95,
    verdict: 'critical',
    threats: ['Lottery/Prize Scam', 'Financial Data Harvesting', 'Advance Fee Fraud', 'Unrealistic Claims'],
    explanation: 'Classic lottery scam pattern. No legitimate lottery contacts winners via SMS or asks for bank details. This is designed to harvest financial information for direct theft or to initiate advance-fee fraud where victims are asked to pay "processing fees".',
    techniques: ['Prize Scam', 'Social Engineering', 'Financial Fraud', 'Data Harvesting'],
    impact: 'Direct financial loss, bank account compromise, identity theft',
    protection: ['Legitimate lotteries never ask for bank details via SMS', 'Never share banking information through text', 'Block and report the sender', 'Inform local cyber crime authorities'],
  },
};

export const aiModels = [
  { name: 'BERT-Phish', type: 'NLP Transformer', accuracy: 99.2, purpose: 'URL & Text Analysis' },
  { name: 'CNN-Clone', type: 'Computer Vision', accuracy: 97.8, purpose: 'Website Clone Detection' },
  { name: 'XGBoost-Fraud', type: 'Ensemble ML', accuracy: 98.5, purpose: 'Financial Fraud Scoring' },
  { name: 'Whisper-Guard', type: 'Speech AI', accuracy: 96.3, purpose: 'Voice Scam Detection' },
  { name: 'DeepScan-V2', type: 'Deep Learning', accuracy: 95.7, purpose: 'Deepfake Detection' },
  { name: 'RF-Sentinel', type: 'Random Forest', accuracy: 98.1, purpose: 'Behavioral Analysis' },
  { name: 'EmotionNet', type: 'NLP + Sentiment', accuracy: 94.9, purpose: 'Manipulation Detection' },
  { name: 'QR-Vision', type: 'CV + OCR', accuracy: 99.0, purpose: 'QR Code Analysis' },
];
