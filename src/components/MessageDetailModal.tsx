import React, { useState } from 'react';
import { 
  X, 
  Send, 
  Volume2, 
  Copy, 
  Mic, 
  MicOff, 
  Lock, 
  CornerDownRight
} from 'lucide-react';
import type { OmniboxMessage } from '../types/message';
import { useMessages } from '../context/MessageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { speakText, VoiceCommandListener } from '../utils/speechUtils';

interface MessageDetailModalProps {
  message: OmniboxMessage | null;
  onClose: () => void;
}

export const MessageDetailModal: React.FC<MessageDetailModalProps> = ({ message, onClose }) => {
  const { replyToMessage, copyOTPCode } = useMessages();
  const { settings, announceToScreenReader } = useAccessibility();

  const [replyText, setReplyText] = useState('');
  const [isRecordingReply, setIsRecordingReply] = useState(false);
  const [voiceListener, setVoiceListener] = useState<VoiceCommandListener | null>(null);

  if (!message) return null;

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;

    replyToMessage(message.id, replyText);
    announceToScreenReader('Reply sent successfully.');
    setReplyText('');
  };

  const readThreadAloud = () => {
    let text = `Message details from ${message.senderName}. ${message.subject ? 'Subject: ' + message.subject + '.' : ''} Content: ${message.content}.`;
    if (message.replies && message.replies.length > 0) {
      text += ` Thread contains ${message.replies.length} replies.`;
      message.replies.forEach((r, idx) => {
        text += ` Reply ${idx + 1} from ${r.sender}: ${r.content}.`;
      });
    }
    speakText(text, settings.voiceSpeed);
    announceToScreenReader(`Reading full thread from ${message.senderName}`);
  };

  const handleQuickChipClick = (template: string) => {
    setReplyText(template);
  };

  const toggleVoiceReplyRecording = () => {
    if (isRecordingReply) {
      if (voiceListener) voiceListener.stopListening();
      setIsRecordingReply(false);
      return;
    }

    const listener = new VoiceCommandListener();
    if (!listener.isSupported()) {
      announceToScreenReader('Speech recognition is not supported in this browser');
      return;
    }

    setVoiceListener(listener);
    setIsRecordingReply(true);
    announceToScreenReader('Listening for voice reply. Speak now.');

    listener.startListening(
      (transcript, isFinal) => {
        setReplyText(transcript);
        if (isFinal) {
          setIsRecordingReply(false);
          announceToScreenReader(`Voice recognized: ${transcript}`);
        }
      },
      (err) => {
        setIsRecordingReply(false);
        announceToScreenReader(`Speech input error: ${err}`);
      }
    );
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-sender-title">
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div className={`platform-badge platform-${message.platform}`}>
              {message.platform.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 id="modal-sender-title" style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                {message.senderName}
              </h2>
              <span className="sender-contact">
                {message.senderContact} • {message.platform.toUpperCase()}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              onClick={readThreadAloud}
              className="icon-btn"
              title="Read Full Thread Aloud"
              aria-label="Read Full Thread Aloud"
            >
              <Volume2 size={18} />
            </button>

            <button
              onClick={onClose}
              className="icon-btn"
              title="Close modal (Esc)"
              aria-label="Close message view"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="modal-body">
          <div style={{ backgroundColor: 'var(--bg-app)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
            {message.subject && (
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                {message.subject}
              </h3>
            )}
            <p className="message-body">{message.content}</p>

            {message.otpCode && (
              <div className="otp-box" style={{ marginTop: '1rem' }}>
                <div>
                  <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--high)' }}>
                    SECURITY OTP CODE
                  </div>
                  <div className="otp-code">{message.otpCode}</div>
                </div>
                <button
                  onClick={() => copyOTPCode(message.otpCode!)}
                  className="btn-primary"
                  style={{ backgroundColor: 'var(--high)', borderColor: 'var(--high)' }}
                >
                  <Copy size={16} />
                  <span>Copy Code</span>
                </button>
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
              <span>Received: {message.timestamp}</span>
              {message.encrypted && (
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--low)' }}>
                  <Lock size={12} /> End-to-End Encrypted
                </span>
              )}
            </div>
          </div>

          {message.replies && message.replies.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h3 style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-subtle)' }}>
                Conversation History ({message.replies.length})
              </h3>
              {message.replies.map(reply => (
                <div
                  key={reply.id}
                  style={{
                    backgroundColor: reply.isUser ? 'var(--primary-light)' : 'var(--bg-app)',
                    border: `1px solid ${reply.isUser ? 'var(--primary)' : 'var(--border-color)'}`,
                    borderRadius: 'var(--radius-md)',
                    padding: '0.85rem 1.15rem',
                    alignSelf: reply.isUser ? 'flex-end' : 'flex-start',
                    maxWidth: '85%'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <CornerDownRight size={14} style={{ color: 'var(--primary)' }} />
                    <span style={{ fontWeight: 700, fontSize: '0.85rem' }}>{reply.sender}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', marginLeft: 'auto' }}>
                      {reply.timestamp}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-main)' }}>{reply.content}</p>
                </div>
              ))}
            </div>
          )}

          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)', marginBottom: '0.4rem' }}>
              Quick Templates
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button
                onClick={() => handleQuickChipClick("Got it, thanks!")}
                className="pill-btn"
                type="button"
              >
                "Got it, thanks!"
              </button>
              <button
                onClick={() => handleQuickChipClick("I am reviewing this right now.")}
                className="pill-btn"
                type="button"
              >
                "Reviewing right now"
              </button>
              <button
                onClick={() => handleQuickChipClick("Can we jump on a call shortly?")}
                className="pill-btn"
                type="button"
              >
                "Call shortly?"
              </button>
            </div>
          </div>

          <form onSubmit={handleSendReply} style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ position: 'relative' }}>
              <textarea
                className="search-input"
                style={{
                  width: '100%',
                  minHeight: '90px',
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.85rem',
                  resize: 'vertical'
                }}
                placeholder={`Type direct reply to ${message.senderName} without opening ${message.platform.toUpperCase()}...`}
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                aria-label={`Type direct reply to ${message.senderName}`}
              />

              <button
                type="button"
                onClick={toggleVoiceReplyRecording}
                className={`icon-btn ${isRecordingReply ? 'active' : ''}`}
                style={{
                  position: 'absolute',
                  bottom: '12px',
                  right: '12px',
                  width: 34,
                  height: 34
                }}
                title={isRecordingReply ? "Stop Voice Input" : "Dictate Reply with Voice"}
                aria-label={isRecordingReply ? "Stop Voice Input" : "Dictate Reply with Voice"}
              >
                {isRecordingReply ? <MicOff size={16} style={{ color: 'var(--critical)' }} /> : <Mic size={16} />}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                Directly dispatches reply back through Omnibox unified connector
              </span>

              <button
                type="submit"
                className="btn-primary"
                disabled={!replyText.trim()}
                style={{ opacity: replyText.trim() ? 1 : 0.6 }}
              >
                <Send size={16} />
                <span>Send Reply</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
