import React, { useEffect, useRef, useState } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { Mic, MicOff, X, Activity, Volume2, User, Bot, Send } from 'lucide-react';
import { Team, MatchContext, PredictionResult, Language } from '../types';

interface LiveAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  homeTeam: Team;
  awayTeam: Team;
  context: MatchContext;
  prediction: PredictionResult | null;
  language: Language;
  t: any;
}

interface TranscriptItem {
    role: 'user' | 'model';
    text: string;
}

const LiveAssistant: React.FC<LiveAssistantProps> = ({ isOpen, onClose, homeTeam, awayTeam, context, prediction, language, t }) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [userVolume, setUserVolume] = useState(0); 
  const [error, setError] = useState<string | null>(null);
  
  // Transcription State
  const [transcripts, setTranscripts] = useState<TranscriptItem[]>([]);
  const [currentUserText, setCurrentUserText] = useState('');
  const [currentModelText, setCurrentModelText] = useState('');
  
  // Text Input State
  const [inputText, setInputText] = useState("");
  
  // Audio Refs
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const outputAudioContextRef = useRef<AudioContext | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const scrollRef = useRef<HTMLDivElement>(null);
  const animationFrameRef = useRef<number>(0);

  useEffect(() => {
    if (isOpen && !isConnected && !isConnecting) {
      startSession();
    }
    return () => {
        disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  // Auto-scroll to bottom of chat
  useEffect(() => {
      if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
  }, [transcripts, currentUserText, currentModelText]);

  const disconnect = () => {
    if (sessionRef.current) {
        // Cleanup logic if needed
    }
    
    // Stop Audio Contexts
    inputAudioContextRef.current?.close();
    outputAudioContextRef.current?.close();
    
    // Stop all active sources
    sourcesRef.current.forEach(source => {
        try { source.stop(); } catch(e) {}
    });
    sourcesRef.current.clear();
    
    // Cancel Visualizer
    if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
    }

    setIsConnected(false);
    setIsConnecting(false);
    setIsSpeaking(false);
    setUserVolume(0);
    setTranscripts([]);
    setCurrentUserText('');
    setCurrentModelText('');
  };

  const startSession = async () => {
    if (!process.env.API_KEY) {
        setError("API Key Missing");
        return;
    }
    setIsConnecting(true);
    setError(null);

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        
        // Setup Audio Contexts
        inputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
        outputAudioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        
        const outputNode = outputAudioContextRef.current.createGain();
        outputNode.connect(outputAudioContextRef.current.destination);

        // --- Visualizer Setup ---
        const analyser = inputAudioContextRef.current.createAnalyser();
        analyser.fftSize = 256;
        const source = inputAudioContextRef.current.createMediaStreamSource(stream);
        source.connect(analyser);

        const updateVolume = () => {
            const dataArray = new Uint8Array(analyser.frequencyBinCount);
            analyser.getByteFrequencyData(dataArray);
            const avg = dataArray.reduce((a, b) => a + b) / dataArray.length;
            // Normalize avg (0-255) to a scale factor (e.g., 0 to 1.5)
            setUserVolume(avg / 128); 
            animationFrameRef.current = requestAnimationFrame(updateVolume);
        };
        updateVolume();
        // ------------------------

        // Construct Rich System Instruction with all Context
        const systemInstruction = `
            You are an advanced AI Football Co-Coach and Analyst.
            Your goal is to provide real-time, data-driven insights for the match.

            MATCH DETAILS:
            - Fixture: ${homeTeam} (Home) vs ${awayTeam} (Away)
            - League: ${context.league}
            
            ENVIRONMENT:
            - Weather: ${context.weather}
            - Travel Distance: ${context.travelDistanceKm} km
            - Referee: ${context.referee} (Factor in strictness for card predictions)
            
            SQUAD STATUS:
            - Home Injuries/Absences: ${context.homeInjuries.length > 0 ? context.homeInjuries.join(', ') : 'Full Squad Available'}
            - Away Injuries/Absences: ${context.awayInjuries.length > 0 ? context.awayInjuries.join(', ') : 'Full Squad Available'}
            
            TACTICAL CONTEXT:
            ${context.tacticalNotes || 'No specific tactical notes provided.'}
            
            PREDICTION DATA (Use this to inform your answers):
            - Forecast: ${prediction?.predictedScore || 'N/A'}
            - Win Probabilities: Home ${prediction?.homeWinProb || 0}%, Draw ${prediction?.drawProb || 0}%, Away ${prediction?.awayWinProb || 0}%
            - Confidence Level: ${prediction?.confidenceScore || 0}/10
            - Key Factor: ${prediction?.shapFactors?.[0]?.name || 'N/A'} (${prediction?.shapFactors?.[0]?.description || ''})
            
            INSTRUCTIONS:
            1. Language: ${language === 'de' ? 'Speak exclusively in German.' : 'Speak exclusively in English.'}
            2. Style: Professional, concise, analytical, but conversational. Like a top-tier TV pundit or assistant coach.
            3. Answer user questions about the match using the provided data. 
            4. If asked about the prediction, explain WHY based on the injuries or tactical notes.
        `;

        const sessionPromise = ai.live.connect({
            model: 'gemini-2.5-flash-native-audio-preview-09-2025',
            callbacks: {
                onopen: () => {
                    setIsConnected(true);
                    setIsConnecting(false);
                    
                    if (inputAudioContextRef.current) {
                        const scriptProcessor = inputAudioContextRef.current.createScriptProcessor(4096, 1, 1);
                        scriptProcessor.onaudioprocess = (e) => {
                            const inputData = e.inputBuffer.getChannelData(0);
                            const pcmBlob = createBlob(inputData);
                            sessionPromise.then(session => session.sendRealtimeInput({ media: pcmBlob }));
                        };
                        // Connect source -> analyser -> scriptProcessor -> destination
                        source.connect(scriptProcessor);
                        scriptProcessor.connect(inputAudioContextRef.current.destination);
                    }
                },
                onmessage: async (msg: LiveServerMessage) => {
                     // Interruption Handling
                     if (msg.serverContent?.interrupted) {
                         sourcesRef.current.forEach(source => {
                             try { source.stop(); } catch(e) {}
                         });
                         sourcesRef.current.clear();
                         if (outputAudioContextRef.current) {
                             nextStartTimeRef.current = outputAudioContextRef.current.currentTime;
                         }
                         setIsSpeaking(false);
                     }

                     // Audio Handling
                     const base64Audio = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
                     if (base64Audio && outputAudioContextRef.current) {
                         setIsSpeaking(true);
                         const ctx = outputAudioContextRef.current;
                         nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
                         
                         const audioBuffer = await decodeAudioData(
                             decode(base64Audio),
                             ctx,
                             24000,
                             1
                         );
                         
                         const source = ctx.createBufferSource();
                         source.buffer = audioBuffer;
                         source.connect(outputNode);
                         source.addEventListener('ended', () => {
                            sourcesRef.current.delete(source);
                            setTimeout(() => {
                                if (sourcesRef.current.size === 0) setIsSpeaking(false);
                            }, 500);
                         });
                         source.start(nextStartTimeRef.current);
                         nextStartTimeRef.current += audioBuffer.duration;
                         sourcesRef.current.add(source);
                     }

                     // Transcription Handling
                     const serverContent = msg.serverContent;
                     if (serverContent) {
                         if (serverContent.inputTranscription) {
                             setCurrentUserText(prev => prev + serverContent.inputTranscription.text);
                         }
                         if (serverContent.outputTranscription) {
                             setCurrentModelText(prev => prev + serverContent.outputTranscription.text);
                         }
                         if (serverContent.turnComplete) {
                             // Commit current texts to history
                             setTranscripts(prev => {
                                 const newItems: TranscriptItem[] = [];
                                 if (currentUserText) newItems.push({ role: 'user', text: currentUserText });
                                 if (currentModelText) newItems.push({ role: 'model', text: currentModelText });
                                 return [...prev, ...newItems];
                             });
                             setCurrentUserText('');
                             setCurrentModelText('');
                         }
                     }
                },
                onclose: () => {
                    setIsConnected(false);
                },
                onerror: (e) => {
                    console.error(e);
                    setError(t.error);
                }
            },
            config: {
                responseModalities: [Modality.AUDIO],
                speechConfig: {
                    voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Fenrir' } }
                },
                systemInstruction: systemInstruction,
                inputAudioTranscription: { model: "gemini-2.5-flash-native-audio-preview-09-2025" },
                outputAudioTranscription: { model: "gemini-2.5-flash-native-audio-preview-09-2025" }
            }
        });
        
        sessionRef.current = sessionPromise;

    } catch (err) {
        console.error(err);
        setError("Failed to initialize audio session");
        setIsConnecting(false);
    }
  };

  const handleSendText = () => {
      if (!inputText.trim() || !isConnected) return;
      
      const textToSend = inputText;
      setInputText("");
      
      // Optimistic update for UI
      setTranscripts(prev => [...prev, { role: 'user', text: textToSend }]);

      if (sessionRef.current) {
          sessionRef.current.then((session: any) => {
              session.send({
                  clientContent: {
                      turns: [{
                          role: 'user',
                          parts: [{ text: textToSend }]
                      }],
                      turnComplete: true
                  }
              });
          });
      }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') handleSendText();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 w-full max-w-lg rounded-3xl p-6 shadow-2xl relative overflow-hidden flex flex-col max-h-[85vh] h-[600px]">
        
        {/* Abstract Background Elements */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex justify-between items-center mb-4 relative z-10 shrink-0">
            <h3 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <Activity className={isSpeaking ? "text-emerald-400 animate-pulse" : "text-slate-400"} size={20}/> 
                {t.title}
            </h3>
            <button 
                onClick={onClose}
                className="p-2 bg-slate-800/50 rounded-full text-slate-400 hover:text-white transition-colors"
            >
                <X size={20} />
            </button>
        </div>

        <div className="flex flex-col items-center gap-4 relative z-10 flex-1 overflow-hidden">
            
            {/* Visualizer Circle */}
            <div className="relative shrink-0 mt-4">
                {/* User Voice Ring (Visualizer) */}
                <div 
                    className={`absolute inset-0 rounded-full border-2 border-blue-500/50 transition-all duration-75`} 
                    style={{ 
                        transform: `scale(${1 + userVolume})`, 
                        opacity: userVolume > 0.1 ? 1 : 0 
                    }}
                ></div>

                {/* AI Glow Ring */}
                <div className={`absolute inset-0 rounded-full blur-xl transition-all duration-500 ${isSpeaking ? 'bg-emerald-500/40 scale-125' : isConnected ? 'bg-blue-500/20 scale-100' : 'bg-transparent'}`}></div>
                
                <div className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 border-4 relative overflow-hidden z-10
                    ${isConnected 
                        ? isSpeaking ? 'border-emerald-500 bg-slate-900 shadow-[0_0_50px_rgba(16,185,129,0.3)]' : 'border-blue-500 bg-slate-900 shadow-[0_0_30px_rgba(59,130,246,0.2)]'
                        : 'border-slate-700 bg-slate-800'
                    }`}
                >
                     {/* Waveform Animation (AI) */}
                     {isSpeaking && (
                         <div className="absolute inset-0 flex items-center justify-center gap-1 opacity-70">
                            {[...Array(5)].map((_, i) => (
                                <div key={i} className="w-1 bg-emerald-400 rounded-full animate-waveform" style={{ animationDelay: `${i * 0.1}s` }}></div>
                            ))}
                         </div>
                     )}

                    {isConnecting ? (
                        <div className="w-8 h-8 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        <div className={`z-10 transition-all duration-300 ${isSpeaking ? 'scale-110 text-emerald-400' : isConnected ? 'text-blue-400' : 'text-slate-500'}`}>
                            {isSpeaking ? <Volume2 size={24} /> : isConnected ? <Mic size={24} /> : <MicOff size={24} />}
                        </div>
                    )}
                </div>
            </div>

            <div className="h-4 flex items-center justify-center shrink-0">
                <p className="text-slate-400 text-[10px] font-medium animate-pulse uppercase tracking-widest">
                    {error ? <span className="text-red-400">{error}</span> : 
                    isConnecting ? t.connecting : 
                    isSpeaking ? <span className="text-emerald-400">{t.speaking}</span> :
                    isConnected ? (userVolume > 0.1 ? <span className="text-blue-400">Receiving Input...</span> : t.listening) : t.disconnected}
                </p>
            </div>

            {/* Conversation History / Transcription */}
            <div 
                className="w-full flex-1 bg-slate-900/50 rounded-xl p-4 border border-slate-700/50 overflow-y-auto custom-scrollbar space-y-3"
                ref={scrollRef}
            >
                {transcripts.length === 0 && !currentUserText && !currentModelText && (
                    <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 text-xs opacity-60">
                        <p className="mb-1">"{t.examples[0]}"</p>
                        <p>"{t.examples[1]}"</p>
                    </div>
                )}

                {transcripts.map((item, i) => (
                    <div key={i} className={`flex gap-3 ${item.role === 'user' ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${item.role === 'user' ? 'bg-blue-600' : 'bg-emerald-600'}`}>
                            {item.role === 'user' ? <User size={12} className="text-white"/> : <Bot size={12} className="text-white"/>}
                        </div>
                        <div className={`rounded-2xl px-3 py-2 text-sm max-w-[80%] ${
                            item.role === 'user' 
                            ? 'bg-blue-600/20 text-blue-100 rounded-tr-sm border border-blue-500/20' 
                            : 'bg-slate-700/50 text-slate-200 rounded-tl-sm border border-slate-600'
                        }`}>
                            {item.text}
                        </div>
                    </div>
                ))}

                {/* Live Typing Indicator */}
                {(currentUserText || currentModelText) && (
                    <div className={`flex gap-3 ${currentUserText ? 'flex-row-reverse' : ''}`}>
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 animate-bounce ${currentUserText ? 'bg-blue-600' : 'bg-emerald-600'}`}>
                            {currentUserText ? <User size={12} className="text-white"/> : <Bot size={12} className="text-white"/>}
                        </div>
                        <div className={`rounded-2xl px-3 py-2 text-sm max-w-[80%] opacity-80 ${
                            currentUserText
                            ? 'bg-blue-600/10 text-blue-100 rounded-tr-sm border border-blue-500/10' 
                            : 'bg-slate-700/30 text-slate-300 rounded-tl-sm border border-slate-600/50'
                        }`}>
                            {currentUserText || currentModelText}
                            <span className="inline-block w-1.5 h-3 ml-1 bg-current animate-pulse align-middle"></span>
                        </div>
                    </div>
                )}
            </div>

            {/* Input Bar */}
            <div className="w-full shrink-0 pt-2 flex gap-2">
                <input 
                    type="text" 
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type a message..."
                    className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 py-2 text-sm text-white focus:ring-2 focus:ring-blue-500 outline-none"
                    disabled={!isConnected}
                />
                <button 
                    onClick={handleSendText}
                    disabled={!inputText.trim() || !isConnected}
                    className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white p-2 rounded-lg transition-colors"
                >
                    <Send size={18} />
                </button>
            </div>
        </div>
      </div>
    </div>
  );
};

// Utils for Audio (Same as before)
function createBlob(data: Float32Array): any {
    const l = data.length;
    const int16 = new Int16Array(l);
    for (let i = 0; i < l; i++) {
        int16[i] = data[i] * 32768;
    }
    const blobData = encode(new Uint8Array(int16.buffer));
    return {
        data: blobData,
        mimeType: 'audio/pcm;rate=16000'
    };
}

function encode(bytes: Uint8Array) {
    let binary = '';
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
}

function decode(base64: string) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
}

async function decodeAudioData(
    data: Uint8Array,
    ctx: AudioContext,
    sampleRate: number,
    numChannels: number,
): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
        const channelData = buffer.getChannelData(channel);
        for (let i = 0; i < frameCount; i++) {
            channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
        }
    }
    return buffer;
}

export default LiveAssistant;