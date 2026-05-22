import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mic, MicOff, Phone, AlertTriangle, Brain, Volume2, Upload, X, Play, Pause,
  FileAudio, Edit3, Loader2, CheckCircle2
} from 'lucide-react';
import { GlassCard, ThreatGauge, VerdictBanner } from '../components/shared';
import { analyzeTranscript, type VoiceAnalysis } from '../lib/voiceAnalyzer';

// Browser SpeechRecognition typing (cross-browser)
type SpeechRecognitionType = any;
const SpeechRecognitionAPI: any =
  typeof window !== 'undefined' ? (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition : null;

const sampleCalls = [
  {
    title: 'Fake Bank Call — Account Freeze Scam',
    transcript:
      'Hello sir, this is calling from State Bank. Your account has been flagged for suspicious activity and will be permanently blocked in the next 30 minutes unless you verify your identity. Please share your Aadhaar number and OTP that we will send to your registered mobile number. This is extremely urgent, sir.',
  },
  {
    title: 'Tech Support Scam — Fake Microsoft',
    transcript:
      'Good afternoon, I am calling from Microsoft Windows Technical Support. We have detected a critical virus on your computer that is stealing your banking passwords right now. You need to give me remote access to your computer immediately so I can fix it. Please download the software from the link I will send you.',
  },
  {
    title: 'Normal Customer Service Call',
    transcript:
      "Hi, this is Sarah from your internet service provider. I'm calling to let you know about our new fiber plans available in your area. Would you like to hear about our current promotions? No rush at all, you can also visit our website for details.",
  },
];

type InputMode = 'sample' | 'upload' | 'record' | 'text';

export default function VoiceAnalysis() {
  const [inputMode, setInputMode] = useState<InputMode>('sample');
  const [selectedSample, setSelectedSample] = useState<number | null>(null);
  const [transcript, setTranscript] = useState('');
  const [analysis, setAnalysis] = useState<VoiceAnalysis | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [transcribeError, setTranscribeError] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioName, setAudioName] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Recording state
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [interimTranscript, setInterimTranscript] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const recognitionRef = useRef<SpeechRecognitionType>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordingTimerRef = useRef<number | null>(null);
  const recordedTranscriptRef = useRef<string>('');

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (recordingTimerRef.current) clearInterval(recordingTimerRef.current);
      if (recognitionRef.current) {
        try { recognitionRef.current.stop(); } catch { /* noop */ }
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        try { mediaRecorderRef.current.stop(); } catch { /* noop */ }
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const runAnalysis = (text: string) => {
    if (!text.trim()) return;
    setIsAnalyzing(true);
    setAnalysis(null);
    setTimeout(() => {
      const result = analyzeTranscript(text);
      setAnalysis(result);
      setIsAnalyzing(false);
    }, 1200);
  };

  const handleSampleSelect = (idx: number) => {
    setInputMode('sample');
    setSelectedSample(idx);
    setTranscript(sampleCalls[idx].transcript);
    clearAudio();
    runAnalysis(sampleCalls[idx].transcript);
  };

  const clearAudio = () => {
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setAudioName(null);
    setIsPlaying(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setTranscribeError(null);
    setInputMode('upload');
    setSelectedSample(null);
    setAnalysis(null);

    if (audioUrl) URL.revokeObjectURL(audioUrl);
    const url = URL.createObjectURL(file);
    setAudioUrl(url);
    setAudioName(file.name);
    setTranscript('');

    // Note: Web Speech API can't transcribe arbitrary audio files in the browser.
    // It only works with live mic. We inform the user clearly.
    setTranscribeError(
      "Audio uploaded! Browser APIs cannot auto-transcribe pre-recorded files. Play the audio and use 🎙️ Live Transcribe to capture it, or paste the transcript manually below."
    );

    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const startRecording = async () => {
    setTranscribeError(null);
    setInputMode('record');
    setSelectedSample(null);
    setTranscript('');
    setInterimTranscript('');
    recordedTranscriptRef.current = '';
    setAnalysis(null);
    clearAudio();

    // Check Speech API availability
    if (!SpeechRecognitionAPI) {
      setTranscribeError('Speech Recognition is not supported in this browser. Use Chrome, Edge, or Safari, or paste your transcript manually.');
      return;
    }

    // Request mic
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      // Record audio in parallel for playback
      try {
        const mr = new MediaRecorder(stream);
        const chunks: Blob[] = [];
        mr.ondataavailable = (e) => {
          if (e.data.size > 0) chunks.push(e.data);
        };
        mr.onstop = () => {
          const blob = new Blob(chunks, { type: 'audio/webm' });
          const url = URL.createObjectURL(blob);
          setAudioUrl(url);
          setAudioName(`recording-${new Date().toISOString().slice(11, 19)}.webm`);
          stream.getTracks().forEach(t => t.stop());
        };
        mr.start();
        mediaRecorderRef.current = mr;
      } catch {
        // Recording is optional — keep going with speech recognition
      }

      // Set up Speech Recognition
      const recognition: SpeechRecognitionType = new SpeechRecognitionAPI();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let interim = '';
        let final = recordedTranscriptRef.current;
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) {
            final += res[0].transcript + ' ';
          } else {
            interim += res[0].transcript;
          }
        }
        recordedTranscriptRef.current = final;
        setTranscript(final);
        setInterimTranscript(interim);
      };

      recognition.onerror = (event: any) => {
        if (event.error === 'no-speech') return; // benign
        setTranscribeError(`Recognition error: ${event.error}`);
      };

      recognition.onend = () => {
        // Auto-restart if still recording (browsers may end after ~60s of silence)
        if (recognitionRef.current === recognition && isRecording) {
          try { recognition.start(); } catch { /* noop */ }
        }
      };

      recognition.start();
      recognitionRef.current = recognition;

      setIsRecording(true);
      setRecordingTime(0);
      recordingTimerRef.current = window.setInterval(() => {
        setRecordingTime(t => t + 1);
      }, 1000);
    } catch (err) {
      setTranscribeError(
        err instanceof Error
          ? `Microphone error: ${err.message}. Please grant mic permission.`
          : 'Could not access microphone.'
      );
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (recordingTimerRef.current) {
      clearInterval(recordingTimerRef.current);
      recordingTimerRef.current = null;
    }
    if (recognitionRef.current) {
      try { recognitionRef.current.stop(); } catch { /* noop */ }
      recognitionRef.current = null;
    }
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      try { mediaRecorderRef.current.stop(); } catch { /* noop */ }
    }

    setInterimTranscript('');

    const final = recordedTranscriptRef.current.trim();
    if (final.length >= 3) {
      setTranscript(final);
      runAnalysis(final);
    } else {
      setTranscribeError("Didn't catch any speech. Try recording again or paste your transcript manually.");
    }
  };

  // Start "Live Transcribe" mode — for transcribing uploaded audio while it plays
  const startLiveTranscribeFromPlayback = async () => {
    if (!audioRef.current) return;
    setTranscribeError(null);
    setIsTranscribing(true);
    setTranscript('');
    setInterimTranscript('');
    recordedTranscriptRef.current = '';

    if (!SpeechRecognitionAPI) {
      setTranscribeError('Speech Recognition is not supported in this browser.');
      setIsTranscribing(false);
      return;
    }

    try {
      // Mic listens while audio plays through speakers
      await navigator.mediaDevices.getUserMedia({ audio: true });

      const recognition: SpeechRecognitionType = new SpeechRecognitionAPI();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        let interim = '';
        let final = recordedTranscriptRef.current;
        for (let i = event.resultIndex; i < event.results.length; i++) {
          const res = event.results[i];
          if (res.isFinal) final += res[0].transcript + ' ';
          else interim += res[0].transcript;
        }
        recordedTranscriptRef.current = final;
        setTranscript(final);
        setInterimTranscript(interim);
      };

      recognition.onerror = (event: any) => {
        if (event.error !== 'no-speech') {
          setTranscribeError(`Recognition error: ${event.error}`);
        }
      };

      recognition.onend = () => {
        setIsTranscribing(false);
        setInterimTranscript('');
        const final = recordedTranscriptRef.current.trim();
        if (final.length >= 3) {
          setTranscript(final);
          runAnalysis(final);
        }
      };

      recognition.start();
      recognitionRef.current = recognition;

      // Play audio
      audioRef.current.currentTime = 0;
      await audioRef.current.play();
      setIsPlaying(true);

      audioRef.current.onended = () => {
        if (recognitionRef.current) {
          try { recognitionRef.current.stop(); } catch { /* noop */ }
          recognitionRef.current = null;
        }
        setIsPlaying(false);
      };
    } catch (err) {
      setTranscribeError(
        err instanceof Error ? `Error: ${err.message}` : 'Could not start live transcription.'
      );
      setIsTranscribing(false);
    }
  };

  const togglePlayback = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const analyzeManualText = () => {
    if (transcript.trim().length < 5) {
      setTranscribeError('Please enter at least a few words of transcript.');
      return;
    }
    setTranscribeError(null);
    runAnalysis(transcript);
  };

  const formatTime = (s: number) =>
    `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="font-orbitron text-2xl md:text-3xl font-bold text-white flex items-center gap-3">
          <Mic className="text-neon-cyan" />
          VOICE SCAM ANALYSIS
        </h1>
        <p className="text-sm text-gray-500 font-mono mt-1">
          Real-time speech recognition + NLP scam detection &mdash; upload audio, record live, or paste transcript
        </p>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*,.wav,.mp3,.m4a,.ogg,.webm"
        className="hidden"
        onChange={handleFileUpload}
      />

      {/* Input mode tabs */}
      <GlassCard>
        <div className="flex flex-wrap gap-2 mb-4">
          {[
            { id: 'upload', label: 'Upload Audio', icon: Upload },
            { id: 'record', label: 'Record Live Call', icon: Mic },
            { id: 'text', label: 'Paste Transcript', icon: Edit3 },
            { id: 'sample', label: 'Try Sample', icon: FileAudio },
          ].map(tab => {
            const Icon = tab.icon;
            const active = inputMode === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setInputMode(tab.id as InputMode)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-bold flex items-center gap-2 transition-all ${
                  active
                    ? 'bg-neon-cyan/10 border border-neon-cyan text-neon-cyan shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                    : 'border border-white/10 text-gray-400 hover:text-white hover:border-white/20'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Upload */}
        {inputMode === 'upload' && (
          <div className="space-y-3">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-full group px-6 py-8 rounded-xl border-2 border-dashed border-neon-cyan/40 text-neon-cyan
                hover:bg-neon-cyan/5 hover:border-neon-cyan transition-all flex flex-col items-center justify-center gap-2"
            >
              <Upload className="w-8 h-8" />
              <span className="font-orbitron font-bold text-sm">UPLOAD AUDIO FILE</span>
              <span className="text-xs font-mono text-gray-500">.wav, .mp3, .m4a, .ogg, .webm</span>
            </button>
          </div>
        )}

        {/* Record */}
        {inputMode === 'record' && (
          <div className="space-y-3">
            {!isRecording ? (
              <button
                onClick={startRecording}
                className="w-full group px-6 py-8 rounded-xl border-2 border-red-400/40 text-red-400
                  hover:bg-red-400/5 hover:border-red-400 transition-all flex flex-col items-center justify-center gap-2"
              >
                <Mic className="w-8 h-8" />
                <span className="font-orbitron font-bold text-sm">START RECORDING CALL</span>
                <span className="text-xs font-mono text-gray-500">Live speech-to-text via your microphone</span>
              </button>
            ) : (
              <div className="rounded-xl border-2 border-red-400 bg-red-400/5 p-6 text-center">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <motion.div
                    className="w-3 h-3 rounded-full bg-red-500"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  <span className="font-orbitron font-bold text-red-400">RECORDING</span>
                  <span className="font-mono text-red-400">{formatTime(recordingTime)}</span>
                </div>

                {/* Live waveform */}
                <div className="flex items-center justify-center gap-1 h-16 mb-3">
                  {Array.from({ length: 30 }, (_, i) => (
                    <motion.div
                      key={i}
                      className="w-1 rounded-full bg-red-400"
                      animate={{ height: [8, Math.random() * 50 + 10, 8] }}
                      transition={{ duration: 0.4 + Math.random() * 0.3, repeat: Infinity, delay: i * 0.02 }}
                    />
                  ))}
                </div>

                <button
                  onClick={stopRecording}
                  className="px-6 py-2 rounded-lg bg-red-500 text-white font-orbitron font-bold text-xs hover:bg-red-600 transition-all flex items-center gap-2 mx-auto"
                >
                  <MicOff className="w-4 h-4" />
                  STOP &amp; ANALYZE
                </button>
              </div>
            )}
          </div>
        )}

        {/* Paste transcript */}
        {inputMode === 'text' && (
          <div className="space-y-3">
            <textarea
              value={transcript}
              onChange={(e) => setTranscript(e.target.value)}
              placeholder="Paste the call transcript here... e.g. 'Sir, your bank account will be blocked unless you share your OTP immediately...'"
              rows={6}
              className="w-full bg-black/30 border border-white/10 rounded-lg p-4 text-sm text-gray-200 font-mono
                focus:border-neon-cyan focus:outline-none focus:ring-1 focus:ring-neon-cyan/30 resize-none"
            />
            <button
              onClick={analyzeManualText}
              className="px-6 py-2 rounded-lg bg-neon-cyan/10 border border-neon-cyan text-neon-cyan font-orbitron font-bold text-xs hover:bg-neon-cyan/20 transition-all"
            >
              ANALYZE TRANSCRIPT →
            </button>
          </div>
        )}

        {/* Samples */}
        {inputMode === 'sample' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {sampleCalls.map((c, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleSampleSelect(i)}
                className={`glass rounded-xl p-4 cursor-pointer transition-all border ${
                  selectedSample === i ? 'border-neon-cyan/40 bg-neon-cyan/5' : 'border-white/5 hover:border-white/10'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Phone className="w-4 h-4 text-neon-cyan" />
                  <span className="text-[10px] font-mono text-gray-500">SAMPLE #{i + 1}</span>
                </div>
                <h3 className="text-sm font-bold text-white mb-1">{c.title}</h3>
                <p className="text-xs text-gray-500 line-clamp-2">{c.transcript.substring(0, 80)}...</p>
              </motion.div>
            ))}
          </div>
        )}

        {/* Error banner */}
        {transcribeError && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 px-4 py-3 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-start gap-2"
          >
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span className="font-mono leading-relaxed">{transcribeError}</span>
          </motion.div>
        )}
      </GlassCard>

      {/* Audio player + Live Transcribe (for uploads) */}
      {audioUrl && (
        <GlassCard>
          <div className="flex items-center gap-3 mb-3">
            <FileAudio className="w-4 h-4 text-neon-cyan" />
            <span className="text-xs font-mono text-gray-400 truncate flex-1">{audioName}</span>
            <button
              onClick={clearAudio}
              className="text-gray-500 hover:text-red-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <audio
            ref={audioRef}
            src={audioUrl}
            onEnded={() => setIsPlaying(false)}
            controls
            className="w-full mb-3"
          />

          {inputMode === 'upload' && (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={togglePlayback}
                className="px-4 py-2 rounded-lg border border-white/10 text-gray-300 font-mono text-xs hover:bg-white/5 transition-all flex items-center gap-2"
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isPlaying ? 'PAUSE' : 'PLAY'}
              </button>
              <button
                onClick={startLiveTranscribeFromPlayback}
                disabled={isTranscribing}
                className="px-4 py-2 rounded-lg bg-neon-cyan/10 border border-neon-cyan text-neon-cyan font-orbitron font-bold text-xs hover:bg-neon-cyan/20 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                {isTranscribing ? <Loader2 className="w-3 h-3 animate-spin" /> : <Mic className="w-3 h-3" />}
                {isTranscribing ? 'TRANSCRIBING…' : 'LIVE TRANSCRIBE'}
              </button>
              <span className="text-[10px] font-mono text-gray-600 self-center">
                Tip: Click "Live Transcribe" then unmute speakers so your mic hears the audio
              </span>
            </div>
          )}
        </GlassCard>
      )}

      {/* Live transcript display */}
      {(transcript || interimTranscript) && (
        <GlassCard>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-neon-cyan" />
              <p className="text-xs font-mono uppercase tracking-wider text-gray-400">
                {isRecording || isTranscribing ? 'Live Transcript' : 'Transcript'}
              </p>
              {(isRecording || isTranscribing) && (
                <span className="text-[10px] font-mono text-red-400 flex items-center gap-1">
                  <motion.span
                    className="w-1.5 h-1.5 rounded-full bg-red-400"
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                  CAPTURING
                </span>
              )}
            </div>
            {transcript && !isRecording && !isTranscribing && !isAnalyzing && !analysis && (
              <button
                onClick={() => runAnalysis(transcript)}
                className="px-3 py-1 rounded-md bg-neon-cyan/10 border border-neon-cyan text-neon-cyan font-mono text-[10px] hover:bg-neon-cyan/20 transition-all"
              >
                RE-ANALYZE
              </button>
            )}
          </div>
          <div className="bg-black/30 rounded-xl p-4 min-h-[80px]">
            <p className="text-sm text-gray-200 leading-relaxed font-mono">
              {transcript}
              {interimTranscript && <span className="text-gray-500 italic">{interimTranscript}</span>}
              {(isRecording || isTranscribing) && (
                <motion.span
                  className="inline-block w-2 h-4 bg-neon-cyan ml-1 align-middle"
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                />
              )}
            </p>
          </div>
        </GlassCard>
      )}

      {/* Analyzing state */}
      {isAnalyzing && (
        <GlassCard>
          <div className="flex items-center justify-center gap-1 h-20">
            {Array.from({ length: 30 }, (_, i) => (
              <motion.div
                key={i}
                className="w-1 rounded-full bg-neon-cyan"
                animate={{ height: [8, Math.random() * 50 + 10, 8] }}
                transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.03 }}
              />
            ))}
          </div>
          <p className="text-center font-mono text-sm text-neon-cyan mt-2">
            {'>'} NLP ENGINE ANALYZING TRANSCRIPT...
          </p>
        </GlassCard>
      )}

      {/* Results */}
      <AnimatePresence>
        {analysis && !isAnalyzing && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <VerdictBanner
              verdict={
                analysis.verdict === 'CRITICAL' ? 'critical'
                : analysis.verdict === 'SCAM' ? 'dangerous'
                : analysis.verdict === 'SUSPICIOUS' ? 'suspicious'
                : 'safe'
              }
              score={analysis.risk}
            />

            {/* Reasoning */}
            <GlassCard neon={analysis.risk > 50 ? 'red' : analysis.risk > 25 ? 'purple' : 'green'}>
              <div className="flex items-center gap-2 mb-4">
                <Brain className="w-4 h-4 text-neon-cyan" />
                <p className="text-xs font-mono uppercase tracking-wider text-gray-400">AI Reasoning</p>
              </div>
              <ul className="space-y-2">
                {analysis.reasoning.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
                    {analysis.risk > 50 ? (
                      <AlertTriangle className="w-4 h-4 text-red-400 mt-0.5 flex-shrink-0" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                    )}
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>

            {/* Emotional analysis — only show if any signal was found */}
            {analysis.matchedSignals.length > 0 && (
              <GlassCard neon={analysis.risk > 50 ? 'red' : 'purple'}>
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="w-4 h-4 text-neon-red" />
                  <p className="text-xs font-mono uppercase tracking-wider text-neon-red">
                    Emotional Manipulation Analysis
                  </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(analysis.emotions).map(([emotion, value]) => (
                    <div key={emotion} className="text-center">
                      <ThreatGauge score={value} size={90} label="" />
                      <p className="text-xs font-mono uppercase text-gray-400 mt-2">
                        {emotion === 'fear' ? '😨 Fear'
                          : emotion === 'urgency' ? '⏰ Urgency'
                          : emotion === 'authority' ? '👔 Authority'
                          : '💪 Pressure'}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Matched signals breakdown */}
            {analysis.matchedSignals.length > 0 && (
              <GlassCard>
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <p className="text-xs font-mono uppercase tracking-wider text-gray-400">
                    Signal Breakdown
                  </p>
                </div>
                <div className="space-y-3">
                  {analysis.matchedSignals.map((s, i) => (
                    <div key={i} className="border-l-2 border-neon-cyan/30 pl-3">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-mono text-white">{s.category}</span>
                        <span className={`text-xs font-mono ${s.score > 60 ? 'text-red-400' : s.score > 30 ? 'text-amber-400' : 'text-gray-400'}`}>
                          {s.score}/100
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {s.matches.map((m, j) => (
                          <span key={j} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-400 font-mono">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Keywords */}
            {analysis.keywords.length > 0 && (
              <GlassCard neon="purple">
                <div className="flex items-center gap-2 mb-4">
                  <AlertTriangle className="w-4 h-4 text-neon-purple" />
                  <p className="text-xs font-mono uppercase tracking-wider text-gray-400">
                    Top Risk Keywords Extracted
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {analysis.keywords.map(k => (
                    <span key={k} className="text-xs px-3 py-1.5 rounded-full bg-neon-purple/10 text-neon-purple border border-neon-purple/20 font-mono">
                      {k}
                    </span>
                  ))}
                </div>
              </GlassCard>
            )}

            {/* Safe message */}
            {analysis.risk < 25 && (
              <GlassCard neon="green">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <CheckCircle2 className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span>No significant scam patterns detected. This call appears to be legitimate or low-risk based on its content.</span>
                </div>
              </GlassCard>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
