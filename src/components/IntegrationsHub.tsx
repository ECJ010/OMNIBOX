import React from 'react';
import { 
  Grid, 
  CheckCircle, 
  XCircle, 
  Volume2, 
  ShieldCheck,
  MessageSquare,
  Mail,
  PhoneCall,
  Users,
  Inbox,
  Power,
  Plus,
  Trash2
} from 'lucide-react';
import { useMessages } from '../context/MessageContext';
import type { PlatformType } from '../types/message';
import { LinkedinIcon, SlackIcon } from './PlatformIcons';

interface IntegrationsHubProps {
  onOpenAddAppModal: () => void;
}

export const IntegrationsHub: React.FC<IntegrationsHubProps> = ({ onOpenAddAppModal }) => {
  const { integrations, toggleIntegration, deleteAppIntegration } = useMessages();

  const getPlatformIcon = (platform: PlatformType, color?: string) => {
    switch (platform) {
      case 'whatsapp': return <MessageSquare size={22} style={{ color: 'var(--color-whatsapp)' }} />;
      case 'linkedin': return <LinkedinIcon size={22} color="var(--color-linkedin)" />;
      case 'gmail': return <Mail size={22} style={{ color: 'var(--color-gmail)' }} />;
      case 'outlook': return <Inbox size={22} style={{ color: 'var(--color-outlook)' }} />;
      case 'sms': return <PhoneCall size={22} style={{ color: 'var(--color-sms)' }} />;
      case 'otp': return <ShieldCheck size={22} style={{ color: 'var(--color-otp)' }} />;
      case 'slack': return <SlackIcon size={22} color="var(--color-slack)" />;
      case 'teams': return <Users size={22} style={{ color: 'var(--color-teams)' }} />;
      default: return <Grid size={22} style={{ color: color || 'var(--primary)' }} />;
    }
  };

  return (
    <div className="content-panel">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.4rem', fontWeight: 800 }}>App Integration Manager</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Connect and manage multi-source message providers, sound/vibration alerts, and custom webhooks.
          </p>
        </div>

        <button onClick={onOpenAddAppModal} className="btn-primary">
          <Plus size={16} />
          <span>Connect New App</span>
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
        {/* Add New App Trigger Card */}
        <div
          onClick={onOpenAddAppModal}
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '2px dashed var(--primary-light)',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            gap: '0.75rem',
            cursor: 'pointer',
            minHeight: '210px',
            transition: 'all 0.2s ease'
          }}
          className="message-card"
        >
          <div 
            style={{ 
              width: 46, 
              height: 46, 
              borderRadius: '50%', 
              backgroundColor: 'var(--primary-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--primary)'
            }}
          >
            <Plus size={24} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Connect Custom App</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-subtle)', marginTop: '0.2rem' }}>
              Integrate Discord, Telegram, Instagram, Reddit or any API Webhook into Omnibox
            </p>
          </div>
        </div>

        {integrations.map((app) => (
          <div
            key={app.id}
            style={{
              backgroundColor: 'var(--bg-card)',
              border: app.connected ? '1px solid var(--border-color)' : '1px solid var(--critical)',
              borderRadius: 'var(--radius-lg)',
              padding: '1.25rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
              opacity: app.connected ? 1 : 0.75
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <div 
                  style={{ 
                    padding: '0.5rem', 
                    borderRadius: 'var(--radius-md)', 
                    backgroundColor: 'var(--bg-app)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {getPlatformIcon(app.id, app.color)}
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                    <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{app.name}</h3>
                    {app.isCustom && (
                      <span className="badge" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', fontSize: '0.65rem' }}>
                        Custom
                      </span>
                    )}
                  </div>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>{app.category}</span>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                {app.isCustom && (
                  <button
                    onClick={() => deleteAppIntegration(app.id)}
                    className="icon-btn"
                    title="Remove App Integration"
                    aria-label={`Remove ${app.name}`}
                  >
                    <Trash2 size={16} style={{ color: 'var(--critical)' }} />
                  </button>
                )}

                <button
                  onClick={() => toggleIntegration(app.id)}
                  className={`icon-btn ${app.connected ? 'active' : ''}`}
                  title={app.connected ? "Disconnect App" : "Connect App"}
                  aria-label={`${app.name} status: ${app.connected ? 'Connected' : 'Disconnected'}`}
                >
                  <Power size={17} style={{ color: app.connected ? 'var(--low)' : 'var(--critical)' }} />
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: app.connected ? 'var(--low)' : 'var(--critical)', fontWeight: 600 }}>
                {app.connected ? <CheckCircle size={14} /> : <XCircle size={14} />}
                {app.connected ? 'Connected & Active' : 'Disconnected'}
              </span>
              <span style={{ color: 'var(--text-subtle)' }}>
                Synced: {app.lastSynced}
              </span>
            </div>

            {/* Custom Alerts Configuration */}
            <div 
              style={{ 
                backgroundColor: 'var(--bg-app)', 
                padding: '0.75rem', 
                borderRadius: 'var(--radius-md)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '0.8rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span title="Sound alerts enabled" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: app.customAlerts.soundEnabled ? 'var(--text-main)' : 'var(--text-subtle)' }}>
                  <Volume2 size={14} /> Sound
                </span>
                <span title="Priority only notification filter" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: app.customAlerts.priorityOnly ? 'var(--high)' : 'var(--text-subtle)' }}>
                  <ShieldCheck size={14} /> {app.customAlerts.priorityOnly ? 'Priority Only' : 'All Alerts'}
                </span>
              </div>

              <span style={{ fontWeight: 700, color: 'var(--primary)' }}>
                {app.unreadCount} unread
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
