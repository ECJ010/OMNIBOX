import React, { useState } from 'react';
import { 
  MessageSquare, 
  Mail, 
  PhoneCall, 
  ShieldCheck, 
  Inbox, 
  Users, 
  Copy, 
  Reply, 
  Pin, 
  Star, 
  Clock, 
  Archive, 
  Trash2, 
  Volume2, 
  CheckCircle,
  Lock,
  Globe,
  CheckSquare,
  Calendar,
  ExternalLink
} from 'lucide-react';
import type { OmniboxMessage, PlatformType } from '../types/message';
import { useMessages } from '../context/MessageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { speakText } from '../utils/speechUtils';
import { LinkedinIcon, SlackIcon } from './PlatformIcons';

export type CardDensity = 'comfortable' | 'compact' | 'ultra-compact';

interface MessageCardProps {
  message: OmniboxMessage;
  density?: CardDensity;
  onOpenDetail: (msg: OmniboxMessage) => void;
}

export const MessageCard: React.FC<MessageCardProps> = ({ 
  message, 
  density = 'comfortable',
  onOpenDetail 
}) => {
  const { 
    toggleReadStatus, 
    togglePinStatus, 
    toggleStarStatus, 
    archiveMessage, 
    deleteMessage, 
    snoozeMessage,
    copyOTPCode,
    translateMessageToggle,
    createTaskFromMessage,
    syncMeetingToCalendar
  } = useMessages();

  const { settings, announceToScreenReader } = useAccessibility();
  const [showSnoozeMenu, setShowSnoozeMenu] = useState(false);

  const getPlatformIcon = (platform: PlatformType) => {
    switch (platform) {
      case 'whatsapp': return <MessageSquare size={13} />;
      case 'linkedin': return <LinkedinIcon size={13} />;
      case 'gmail': return <Mail size={13} />;
      case 'outlook': return <Inbox size={13} />;
      case 'sms': return <PhoneCall size={13} />;
      case 'otp': return <ShieldCheck size={13} />;
      case 'slack': return <SlackIcon size={13} />;
      case 'teams': return <Users size={13} />;
      default: return <MessageSquare size={13} />;
    }
  };

  const getPlatformLabel = (platform: PlatformType) => {
    switch (platform) {
      case 'whatsapp': return 'WhatsApp';
      case 'linkedin': return 'LinkedIn';
      case 'gmail': return 'Gmail';
      case 'outlook': return 'Outlook';
      case 'sms': return 'SMS';
      case 'otp': return 'Security OTP';
      case 'slack': return 'Slack';
      case 'teams': return 'Teams';
      default: return platform;
    }
  };

  const readAloud = (e: React.MouseEvent) => {
    e.stopPropagation();
    const contentText = message.isTranslated && message.translatedContent ? message.translatedContent : message.content;
    const textToRead = `Message from ${message.senderName} on ${getPlatformLabel(message.platform)}. ${message.subject ? 'Subject: ' + message.subject + '.' : ''} Content: ${contentText}`;
    speakText(textToRead, settings.voiceSpeed);
    announceToScreenReader(`Reading message aloud from ${message.senderName}`);
  };

  const handleCopyOTP = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (message.otpCode) {
      copyOTPCode(message.otpCode);
      announceToScreenReader(`OTP Code ${message.otpCode} copied`);
    }
  };

  return (
    <article 
      className={`message-card density-${density} ${!message.isRead ? 'unread' : ''} ${message.priority === 'critical' ? 'critical' : ''}`}
      onClick={() => onOpenDetail(message)}
      tabIndex={0}
      role="region"
      aria-label={`Message from ${message.senderName} on ${getPlatformLabel(message.platform)}, priority ${message.priority}`}
    >
      {/* Header Row */}
      <div className="message-header">
        <div className="message-sender-info">
          <div 
            className={`platform-badge platform-${message.platform}`}
            style={{ width: density === 'ultra-compact' ? 22 : 26, height: density === 'ultra-compact' ? 22 : 26 }}
            title={`Source app: ${getPlatformLabel(message.platform)}`}
            aria-label={getPlatformLabel(message.platform)}
          >
            {getPlatformIcon(message.platform)}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span className="sender-name" style={{ fontSize: density === 'ultra-compact' ? '0.82rem' : '0.9rem' }}>{message.senderName}</span>
              {message.encrypted && (
                <span title="End-to-End Encrypted" style={{ color: 'var(--low)' }}>
                  <Lock size={10} />
                </span>
              )}
              {message.isPinned && (
                <span title="Pinned Message" style={{ color: 'var(--primary)' }}>
                  <Pin size={10} />
                </span>
              )}
            </div>
            {density !== 'ultra-compact' && (
              <span className="sender-contact">
                {message.senderContact} • {getPlatformLabel(message.platform)}
              </span>
            )}
          </div>
        </div>

        {/* Right Header Controls & Priority Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          {message.originalLanguage && density === 'comfortable' && (
            <button
              onClick={(e) => { e.stopPropagation(); translateMessageToggle(message.id); }}
              className="pill-btn"
              style={{ fontSize: '0.65rem', padding: '0.1rem 0.4rem', backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}
              title={`Auto-translated from ${message.originalLanguage}. Click to toggle.`}
            >
              <Globe size={11} />
              <span>{message.isTranslated ? `Translated (${message.originalLanguage})` : `Original (${message.originalLanguage})`}</span>
            </button>
          )}

          <span 
            className="badge" 
            style={{ 
              backgroundColor: `var(--${message.priority}-bg)`, 
              color: `var(--${message.priority})`,
              border: `1px solid var(--${message.priority})`,
              textTransform: 'uppercase',
              fontSize: '0.62rem',
              padding: '0.05rem 0.35rem'
            }}
          >
            {message.priority}
          </span>

          <span style={{ fontSize: '0.72rem', color: 'var(--text-subtle)' }}>
            {message.timestamp}
          </span>

          {/* Quick Header Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.15rem' }} onClick={e => e.stopPropagation()}>
            <button
              onClick={() => toggleStarStatus(message.id)}
              className={`icon-btn ${message.isStarred ? 'active' : ''}`}
              style={{ width: 24, height: 24, minWidth: 24, minHeight: 24 }}
              title={message.isStarred ? "Unstar" : "Star"}
            >
              <Star size={11} fill={message.isStarred ? "currentColor" : "none"} />
            </button>

            <button
              onClick={() => togglePinStatus(message.id)}
              className={`icon-btn ${message.isPinned ? 'active' : ''}`}
              style={{ width: 24, height: 24, minWidth: 24, minHeight: 24 }}
              title={message.isPinned ? "Unpin" : "Pin"}
            >
              <Pin size={11} />
            </button>

            <button
              onClick={() => toggleReadStatus(message.id)}
              className={`icon-btn ${message.isRead ? '' : 'active'}`}
              style={{ width: 24, height: 24, minWidth: 24, minHeight: 24 }}
              title={message.isRead ? "Mark Unread" : "Mark Read"}
            >
              <CheckCircle size={11} />
            </button>
          </div>
        </div>
      </div>

      {/* Subject line if email */}
      {message.subject && (
        <h3 style={{ fontSize: density === 'ultra-compact' ? '0.8rem' : '0.875rem', fontWeight: 700, color: 'var(--text-main)', marginTop: '0.05rem' }}>
          {message.subject}
        </h3>
      )}

      {/* Message Content */}
      <p className="message-body">
        {message.isTranslated && message.translatedContent ? message.translatedContent : message.content}
      </p>

      {/* Extracted Meeting Invite Callout */}
      {message.meetingInvite && (
        <div 
          onClick={e => e.stopPropagation()}
          style={{
            backgroundColor: 'rgba(249, 115, 22, 0.08)',
            border: '1px dashed var(--high)',
            borderRadius: '6px',
            padding: '0.35rem 0.55rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '0.72rem',
            marginTop: '0.1rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Calendar size={12} style={{ color: 'var(--high)' }} />
            <span>
              <strong>Invite:</strong> {message.meetingInvite.title} - {message.meetingInvite.date}
            </span>
          </div>
          <button
            onClick={() => syncMeetingToCalendar(message.id)}
            className="btn-primary"
            style={{ height: 22, fontSize: '0.68rem', padding: '0 0.45rem', backgroundColor: 'var(--high)', borderColor: 'var(--high)' }}
          >
            <ExternalLink size={10} />
            <span>{message.meetingInvite.syncedToCalendar ? 'Synced' : 'Add Calendar'}</span>
          </button>
        </div>
      )}

      {/* Compact OTP Callout Box */}
      {message.otpCode && (
        <div className="otp-box-compact" onClick={e => e.stopPropagation()}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--high)', textTransform: 'uppercase' }}>
              OTP:
            </span>
            <span className="otp-code-compact" style={{ fontSize: '1rem' }}>{message.otpCode}</span>
            <span style={{ fontSize: '0.68rem', color: 'var(--text-subtle)' }}>
              ({message.expiresIn || '5m valid'})
            </span>
          </div>
          <button
            onClick={handleCopyOTP}
            className="btn-primary"
            style={{ backgroundColor: 'var(--high)', borderColor: 'var(--high)', height: 24, fontSize: '0.7rem', padding: '0 0.55rem' }}
            aria-label={`Copy OTP Code ${message.otpCode}`}
          >
            <Copy size={11} />
            <span>Copy</span>
          </button>
        </div>
      )}

      {/* Sleek Action Footer Bar */}
      <div className="card-actions" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <button
            onClick={() => onOpenDetail(message)}
            className="btn-primary"
            style={{ height: 26, fontSize: '0.72rem', padding: '0 0.6rem' }}
            aria-label="Direct reply to message"
          >
            <Reply size={11} />
            <span>Reply</span>
          </button>

          <button
            onClick={() => createTaskFromMessage(message)}
            className="btn-secondary"
            style={{ height: 26, fontSize: '0.72rem', padding: '0 0.6rem' }}
            title="Turn message into a to-do task"
            aria-label="Create Task"
          >
            <CheckSquare size={11} style={{ color: 'var(--primary)' }} />
            <span>+ Task</span>
          </button>
        </div>

        {/* Right Action Tools */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
          <button
            onClick={readAloud}
            className="icon-btn"
            style={{ width: 24, height: 24, minWidth: 24, minHeight: 24 }}
            title="Read Message Aloud"
          >
            <Volume2 size={11} />
          </button>

          {/* Snooze Dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowSnoozeMenu(!showSnoozeMenu)}
              className="icon-btn"
              style={{ width: 24, height: 24, minWidth: 24, minHeight: 24 }}
              title="Snooze Message"
            >
              <Clock size={11} />
            </button>

            {showSnoozeMenu && (
              <div 
                style={{
                  position: 'absolute',
                  bottom: '100%',
                  right: 0,
                  marginBottom: '0.25rem',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.2rem',
                  boxShadow: 'var(--shadow-md)',
                  zIndex: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.2rem',
                  minWidth: '110px'
                }}
              >
                <button 
                  className="sidebar-item" 
                  onClick={() => { snoozeMessage(message.id, 15); setShowSnoozeMenu(false); }}
                  style={{ padding: '0.35rem 0.5rem', fontSize: '0.75rem' }}
                >
                  15 minutes
                </button>
                <button 
                  className="sidebar-item" 
                  onClick={() => { snoozeMessage(message.id, 60); setShowSnoozeMenu(false); }}
                  style={{ padding: '0.35rem 0.5rem', fontSize: '0.75rem' }}
                >
                  1 hour
                </button>
                <button 
                  className="sidebar-item" 
                  onClick={() => { snoozeMessage(message.id, 24 * 60); setShowSnoozeMenu(false); }}
                  style={{ padding: '0.35rem 0.5rem', fontSize: '0.75rem' }}
                >
                  Tomorrow
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => archiveMessage(message.id)}
            className="icon-btn"
            style={{ width: 24, height: 24, minWidth: 24, minHeight: 24 }}
            title="Archive Message"
          >
            <Archive size={11} />
          </button>

          <button
            onClick={() => deleteMessage(message.id)}
            className="icon-btn"
            style={{ width: 24, height: 24, minWidth: 24, minHeight: 24 }}
            title="Delete Message"
          >
            <Trash2 size={11} style={{ color: 'var(--critical)' }} />
          </button>
        </div>
      </div>
    </article>
  );
};
