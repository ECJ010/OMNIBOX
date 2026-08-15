import React, { useState, useEffect } from 'react';
import { Mic, MicOff, X, Command, CheckCircle2 } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useMessages } from '../context/MessageContext';
import { VoiceCommandListener, speakText } from '../utils/speechUtils';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({ isOpen, onClose }) => {
  const { 
    settings, 
    toggleTheme, 
    toggleCognitiveMode
  } = useAccessibility();
  
  const { 
    messages, 
    setFilters, 
    resetFilters, 
    urgentMessagesCount,
    copyOTPCode
  } = useMessages();

  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [listener, setListener] = useState<VoiceCommandListener | null>(null);

  useEffect(() => {
    if (isOpen) {
      startListeningSession();
    } else {
      stopListeningSession();
    }

    return () => {
      stopListeningSession();
    };
  }, [isOpen]);

  const startListeningSession = () => {
    const vListener = new VoiceCommandListener();
    if (!vListener.isSupported()) {
      setLastAction("Web Speech API is not supported in this browser environment. You can use command shortcuts below.");
      return;
    }

    setListener(vListener);
    setIsListening(true);
    setTranscript("Listening for voice commands...");

    vListener.startListening(
      (text, isFinal) => {
        setTranscript(text);
        if (isFinal) {
          processVoiceCommand(text);
        }
      },
      (err) => {
        setIsListening(false);
        setLastAction(`Mic error: ${err}`);
      }
    );
  };

  const stopListeningSession = () => {
    if (listener) {
      listener.stopListening();
    }
    setIsListening(false);
  };

  const processVoiceCommand = (cmdText: string) => {
    const cmd = cmdText.toLowerCase();

    if (cmd.includes('read latest whatsapp') || cmd.includes('latest whatsapp')) {
      const waMsg = messages.find(m => m.platform === 'whatsapp' && !m.isArchived);
      if (waMsg) {
        const speakMsg = `Latest WhatsApp message from ${waMsg.senderName}: ${waMsg.content}`;
        speakText(speakMsg, settings.voiceSpeed);
        setLastAction(`Reading WhatsApp message from ${waMsg.senderName}`);
      } else {
        speakText("No WhatsApp messages found", settings.voiceSpeed);
      }
    } else if (cmd.includes('urgent') || cmd.includes('otp')) {
      setFilters(prev => ({ ...prev, onlyUrgent: true, platformFilter: 'all' }));
      speakText(`Showing ${urgentMessagesCount} urgent messages and OTPs`, settings.voiceSpeed);
      setLastAction("Filtered timeline to Urgent & OTPs");
    } else if (cmd.includes('read otp') || cmd.includes('code')) {
      const otpMsg = messages.find(m => m.otpCode && !m.isArchived);
      if (otpMsg && otpMsg.otpCode) {
        speakText(`Your active OTP code is ${otpMsg.otpCode.split('').join(' ')}`, settings.voiceSpeed);
        copyOTPCode(otpMsg.otpCode);
        setLastAction(`Read and copied OTP Code: ${otpMsg.otpCode}`);
      } else {
        speakText("No active OTP code found", settings.voiceSpeed);
      }
    } else if (cmd.includes('work') || cmd.includes('email')) {
      setFilters(prev => ({ ...prev, categoryFilter: 'work', platformFilter: 'all' }));
      speakText("Filtering timeline to Work messages", settings.voiceSpeed);
      setLastAction("Filtered to Work & Projects");
    } else if (cmd.includes('contrast') || cmd.includes('theme')) {
      toggleTheme();
      speakText("Switched contrast theme", settings.voiceSpeed);
      setLastAction("Toggled display theme");
    } else if (cmd.includes('cognitive') || cmd.includes('simplified')) {
      toggleCognitiveMode();
      speakText("Toggled simplified cognitive mode", settings.voiceSpeed);
      setLastAction("Toggled Cognitive View");
    } else if (cmd.includes('clear') || cmd.includes('reset') || cmd.includes('all')) {
      resetFilters();
      speakText("Reset all timeline filters", settings.voiceSpeed);
      setLastAction("Reset all filters");
    } else {
      speakText(`Unrecognized command: ${cmdText}. Please try again.`, settings.voiceSpeed);
      setLastAction(`Unrecognized command: "${cmdText}"`);
    }

    setTimeout(() => {
      if (isOpen) startListeningSession();
    }, 2500);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="voice-modal-title">
      <div className="modal-content" style={{ maxWidth: 520 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Mic size={20} style={{ color: 'var(--primary)' }} />
            <h2 id="voice-modal-title" style={{ fontSize: '1.1rem', fontWeight: 800 }}>
              Voice Navigation Assistant
            </h2>
          </div>
          <button onClick={onClose} className="icon-btn" aria-label="Close voice assistant">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ textAlign: 'center', alignItems: 'center' }}>
          {/* Animated Visual Listening Orb */}
          <div 
            style={{
              width: 90,
              height: 90,
              borderRadius: '50%',
              backgroundColor: isListening ? 'var(--primary-light)' : 'var(--bg-app)',
              border: isListening ? '3px solid var(--primary)' : '3px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: isListening ? '0 0 25px rgba(99, 102, 241, 0.5)' : 'none',
              transition: 'all 0.3s ease',
              margin: '1rem 0'
            }}
          >
            {isListening ? (
              <Mic size={36} style={{ color: 'var(--primary)' }} />
            ) : (
              <MicOff size={36} style={{ color: 'var(--text-subtle)' }} />
            )}
          </div>

          <p style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>
            {transcript || "Speak a command..."}
          </p>

          {lastAction && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--low)', fontSize: '0.9rem', fontWeight: 600 }}>
              <CheckCircle2 size={16} />
              <span>{lastAction}</span>
            </div>
          )}

          <div style={{ width: '100%', textAlign: 'left', marginTop: '1rem' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-subtle)', marginBottom: '0.5rem' }}>
              Supported Voice Commands
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', listStyle: 'none' }}>
              <li className="sidebar-item" style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}>
                <Command size={14} /> 🗣️ "Read my latest WhatsApp message"
              </li>
              <li className="sidebar-item" style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}>
                <Command size={14} /> 🗣️ "Read OTP code"
              </li>
              <li className="sidebar-item" style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}>
                <Command size={14} /> 🗣️ "Show urgent messages"
              </li>
              <li className="sidebar-item" style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}>
                <Command size={14} /> 🗣️ "Show work emails"
              </li>
              <li className="sidebar-item" style={{ padding: '0.4rem 0.6rem', fontSize: '0.85rem' }}>
                <Command size={14} /> 🗣️ "Enable cognitive mode"
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
