import React, { useState, useEffect, useRef } from 'react';
import { useChat } from 'ai/react';
import { Mic, MicOff, Volume2, VolumeX, Send, RefreshCw, MessageSquare } from 'lucide-react';
import { useWorkspace, CardId, EmotionType } from '../context/WorkspaceContext';

export const ChatInterface: React.FC = () => {
  const { openCard, closeCard, highlightCard, clearWorkspace, updateAura, voiceEnabled, setVoiceEnabled, pendingQuestion, clearPendingQuestion } = useWorkspace();
  const [isListening, setIsListening] = useState(false);
  const [chatOpen, setChatOpen] = useState(true);
  const recognitionRef = useRef<any>(null);
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Vercel AI SDK Client Hook
  const { messages, input, handleInputChange, handleSubmit, isLoading, reload, setMessages } = useChat({
    api: '/api/chat',
    maxSteps: 5, // Automatically resolve tool calls
    onFinish: (message) => {
      // Narrate message when it finishes streaming, if voice is enabled
      if (voiceEnabled && window.speechSynthesis) {
        speakText(message.content);
      } else {
        // Just show text bubble briefly or clear it
        updateAura({ speechText: message.content, emotion: 'happy' });
        setTimeout(() => {
          updateAura({ speechText: '', emotion: 'idle' });
        }, 8000);
      }
    }
  });

  // Watch for pending questions triggered from cards
  useEffect(() => {
    if (pendingQuestion) {
      // Simulate input change
      handleInputChange({ target: { value: pendingQuestion } } as any);
      clearPendingQuestion();
      
      const timer = setTimeout(() => {
        const submitBtn = document.getElementById('chat-submit-btn');
        if (submitBtn) {
          submitBtn.click();
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [pendingQuestion, handleInputChange, clearPendingQuestion]);

  // Monitor tool calls to trigger workspace manipulations
  useEffect(() => {
    if (messages.length === 0) return;
    const lastMessage = messages[messages.length - 1];

    if (lastMessage.role === 'assistant' && lastMessage.toolInvocations) {
      lastMessage.toolInvocations.forEach((toolCall: any) => {
        const { toolName, args, state } = toolCall;
        if (toolName === 'manipulateInterface' && state === 'result') {
          const { action, targetModule, layoutProps, emotionState } = args;

          // 1. Emotion state shift
          if (emotionState) {
            updateAura({ emotion: emotionState as EmotionType });
          }

          // 2. Position of NPC
          if (layoutProps?.npcPosition) {
            updateAura({ position: layoutProps.npcPosition });
          }

          // 3. Action handling
          if (action === 'OPEN_CARD' && targetModule) {
            const cardId = targetModule as CardId;
            const x = layoutProps?.cardPosition?.x;
            const y = layoutProps?.cardPosition?.y;
            openCard(cardId, x, y);
            highlightCard(cardId);
          } else if (action === 'CLOSE_CARD' && targetModule) {
            closeCard(targetModule as CardId);
          } else if (action === 'HIGHLIGHT_ELEMENT' && targetModule) {
            highlightCard(targetModule as CardId);
          } else if (action === 'CLEAR_WORKSPACE') {
            clearWorkspace();
          }
        }
      });
    }
  }, [messages, openCard, closeCard, highlightCard, clearWorkspace, updateAura]);

  // Handle TTS Speak
  const speakText = (text: string) => {
    if (!window.speechSynthesis) return;

    // Cancel current speaking
    window.speechSynthesis.cancel();

    // Clean text from markdown markers to make voice sound natural
    const cleanText = text.replace(/[*#`_\-]/g, '');

    const utterance = new SpeechSynthesisUtterance(cleanText);
    speechUtteranceRef.current = utterance;

    // Try to find a Spanish voice
    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(v => v.lang.startsWith('es')) || voices[0];
    if (spanishVoice) utterance.voice = spanishVoice;

    utterance.lang = 'es-MX';
    utterance.rate = 1.05;

    // Sync mouth animation during speech
    utterance.onstart = () => {
      updateAura({ emotion: 'talking', speechText: text });
    };

    utterance.onend = () => {
      updateAura({ emotion: 'happy', speechText: '' });
    };

    utterance.onerror = () => {
      updateAura({ emotion: 'idle', speechText: '' });
    };

    window.speechSynthesis.speak(utterance);
  };

  // Stop current speaking
  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      updateAura({ emotion: 'idle', speechText: '' });
    }
  };

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const rec = new SpeechRecognition();
        rec.continuous = false;
        rec.interimResults = false;
        rec.lang = 'es-MX';

        rec.onstart = () => {
          setIsListening(true);
          updateAura({ emotion: 'thinking', speechText: 'Te escucho...' });
          stopSpeaking();
        };

        rec.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          updateAura({ speechText: `"${transcript}"` });
          
          // Inject to chat input and submit
          const syntheticEvent = {
            preventDefault: () => {},
            target: { value: transcript }
          } as any;
          
          // Submit transcription
          handleInputChange({ target: { value: transcript } } as any);
          setTimeout(() => {
            const submitBtn = document.getElementById('chat-submit-btn');
            if (submitBtn) submitBtn.click();
          }, 300);
        };

        rec.onerror = () => {
          setIsListening(false);
          updateAura({ emotion: 'idle', speechText: '' });
        };

        rec.onend = () => {
          setIsListening(false);
        };

        recognitionRef.current = rec;
      }
    }

    // Load voices
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
  }, [handleInputChange]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert('Tu navegador no soporta reconocimiento de voz nativo (Prueba Google Chrome o Microsoft Edge).');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  const handleVoiceToggle = () => {
    const nextVal = !voiceEnabled;
    setVoiceEnabled(nextVal);
    if (!nextVal) {
      stopSpeaking();
    } else {
      updateAura({ emotion: 'happy', speechText: 'Voz activada. Responderé hablándote.' });
      setTimeout(() => updateAura({ speechText: '' }), 3000);
    }
  };

  // Clean initial greeting on mount
  useEffect(() => {
    updateAura({
      emotion: 'happy',
      speechText: '¡Hola! Soy AURA, tu guía en el portafolio de Jorge Luis Mendoza. ¿Qué te gustaría ver hoy?'
    });
    setTimeout(() => {
      updateAura({ speechText: '', emotion: 'idle' });
    }, 8000);
  }, []);

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-[1000] w-[90%] max-w-xl pointer-events-auto">
      {/* Floating Chat Panel */}
      <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950/80 backdrop-blur-xl shadow-2xl overflow-hidden transition-all duration-300">
        
        {/* Toggleable Messages log */}
        {chatOpen && messages.length > 0 && (
          <div className="max-h-48 overflow-y-auto p-4 border-b border-slate-900/60 custom-scrollbar flex flex-col space-y-3 bg-slate-950/50">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-xl px-3 py-2 text-xs leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-200'
                      : 'bg-slate-900/60 border border-slate-800/80 text-slate-300'
                  }`}
                >
                  {/* Skip tool rendering in chat log */}
                  {m.toolInvocations ? (
                    <span className="text-[10px] text-slate-500 font-mono italic">AURA ajustando el espacio de trabajo...</span>
                  ) : (
                    m.content
                  )}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-slate-900/40 border border-slate-900 text-slate-500 rounded-xl px-3 py-2 text-xs flex items-center space-x-2">
                  <RefreshCw size={12} className="animate-spin" />
                  <span className="font-mono text-[10px]">AURA pensando...</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Input Bar */}
        <form onSubmit={handleSubmit} className="flex items-center p-2.5 space-x-2 bg-slate-950/40">
          {/* Toggle Log View */}
          <button
            type="button"
            onClick={() => setChatOpen(!chatOpen)}
            className={`p-2 rounded-xl border transition-colors ${
              chatOpen 
                ? 'bg-slate-900 border-slate-800 text-cyan-400' 
                : 'bg-slate-950 border-slate-900 text-slate-500 hover:text-slate-300'
            }`}
            title="Ver Historial"
          >
            <MessageSquare size={16} />
          </button>

          {/* Text Input */}
          <input
            value={input}
            onChange={handleInputChange}
            placeholder="Pregúntale a AURA (ej. 'Muéstrame Kinari' o 'Ruta Express')..."
            className="flex-1 bg-slate-900/80 border border-slate-850 hover:border-slate-800 focus:border-cyan-500/50 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none placeholder-slate-500 transition-colors font-sans"
            disabled={isLoading || isListening}
          />

          {/* Voice Input (Microphone) */}
          <button
            type="button"
            onClick={toggleListening}
            className={`p-2.5 rounded-xl border transition-all duration-300 ${
              isListening
                ? 'bg-red-500/20 border-red-500/50 text-red-400 animate-pulse'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-red-400'
            }`}
            title={isListening ? 'Detener Micrófono' : 'Preguntar con Voz'}
          >
            {isListening ? <MicOff size={16} /> : <Mic size={16} />}
          </button>

          {/* Voice Output Toggle (TTS) */}
          <button
            type="button"
            onClick={handleVoiceToggle}
            className={`p-2.5 rounded-xl border transition-all duration-300 ${
              voiceEnabled
                ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
            }`}
            title={voiceEnabled ? 'Desactivar Voz de AURA' : 'Activar Voz de AURA'}
          >
            {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>

          {/* Submit button */}
          <button
            type="submit"
            id="chat-submit-btn"
            disabled={isLoading || !input.trim()}
            className="p-2.5 rounded-xl bg-gradient-to-tr from-cyan-500 to-emerald-500 text-slate-950 font-bold hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] disabled:opacity-40 disabled:shadow-none transition-all duration-300"
          >
            <Send size={15} />
          </button>
        </form>
      </div>
    </div>
  );
};
