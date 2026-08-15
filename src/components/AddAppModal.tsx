import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import { useMessages } from '../context/MessageContext';

interface AddAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ACCENT_COLORS = [
  { name: 'Indigo', value: '#6366f1' },
  { name: 'Emerald', value: '#10b981' },
  { name: 'Pink', value: '#ec4899' },
  { name: 'Amber', value: '#f59e0b' },
  { name: 'Cyan', value: '#06b6d4' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Rose', value: '#f43f5e' },
];

export const AddAppModal: React.FC<AddAppModalProps> = ({ isOpen, onClose }) => {
  const { addAppIntegration } = useMessages();

  const [appName, setAppName] = useState('');
  const [category, setCategory] = useState('Instant Messaging');
  const [selectedColor, setSelectedColor] = useState('#6366f1');
  const [integrationType, setIntegrationType] = useState<'oauth' | 'token' | 'webhook'>('oauth');
  const [apiKey, setApiKey] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appName.trim()) return;

    addAppIntegration({
      name: appName.trim(),
      category,
      color: selectedColor,
      apiKey,
      webhookUrl,
      iconName: 'Grid',
    });

    setAppName('');
    setApiKey('');
    setWebhookUrl('');
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="add-app-modal-title">
      <div className="modal-content" style={{ maxWidth: 540 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <div 
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                backgroundColor: 'var(--primary-light)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--primary)'
              }}
            >
              <Plus size={18} />
            </div>
            <div>
              <h2 id="add-app-modal-title" style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                Add App to Omnibox
              </h2>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>
                Connect a custom app, social feed, or webhook service
              </span>
            </div>
          </div>

          <button onClick={onClose} className="icon-btn" aria-label="Close modal">
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          {/* Quick Presets */}
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', marginBottom: '0.4rem', display: 'block' }}>
              Quick Preset Apps
            </label>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
              {['Telegram', 'Discord', 'Instagram', 'Twitter / X', 'Reddit', 'Zendesk'].map(preset => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAppName(preset)}
                  className="pill-btn"
                  style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem' }}
                >
                  + {preset}
                </button>
              ))}
            </div>
          </div>

          {/* App Name */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)' }}>
              App Name *
            </label>
            <input
              type="text"
              className="search-input"
              style={{
                width: '100%',
                backgroundColor: 'var(--bg-input)',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                padding: '0.6rem 0.85rem',
                marginTop: '0.25rem'
              }}
              placeholder="e.g. Discord, Telegram, Custom Support Bot"
              value={appName}
              onChange={e => setAppName(e.target.value)}
              required
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)' }}>
              App Category
            </label>
            <select
              className="pill-btn"
              style={{ width: '100%', borderRadius: 'var(--radius-md)', padding: '0.55rem', marginTop: '0.25rem' }}
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              <option value="Instant Messaging">Instant Messaging</option>
              <option value="Social Media">Social Media</option>
              <option value="Customer Support">Customer Support</option>
              <option value="Developer Alerts">Developer Alerts</option>
              <option value="Security & Auth">Security & Auth</option>
              <option value="Email">Email Provider</option>
            </select>
          </div>

          {/* Color Picker Accent */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem', display: 'block' }}>
              App Accent Badge Color
            </label>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {ACCENT_COLORS.map(c => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => setSelectedColor(c.value)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    backgroundColor: c.value,
                    border: selectedColor === c.value ? '2.5px solid #ffffff' : 'none',
                    boxShadow: selectedColor === c.value ? '0 0 10px ' + c.value : 'none',
                    cursor: 'pointer'
                  }}
                  title={c.name}
                />
              ))}
            </div>
          </div>

          {/* Integration Type Selector */}
          <div>
            <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem', display: 'block' }}>
              Connection Method
            </label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                type="button"
                onClick={() => setIntegrationType('oauth')}
                className={`pill-btn ${integrationType === 'oauth' ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
              >
                OAuth 2.0
              </button>
              <button
                type="button"
                onClick={() => setIntegrationType('token')}
                className={`pill-btn ${integrationType === 'token' ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
              >
                API Token
              </button>
              <button
                type="button"
                onClick={() => setIntegrationType('webhook')}
                className={`pill-btn ${integrationType === 'webhook' ? 'active' : ''}`}
                style={{ flex: 1, justifyContent: 'center' }}
              >
                Webhook
              </button>
            </div>
          </div>

          {/* Token / Webhook input */}
          {integrationType === 'token' && (
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)' }}>
                API Key / Bot Token
              </label>
              <input
                type="text"
                className="search-input"
                style={{ width: '100%', backgroundColor: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.55rem', marginTop: '0.2rem' }}
                placeholder="xoxb-your-bot-token..."
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
              />
            </div>
          )}

          {integrationType === 'webhook' && (
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)' }}>
                Webhook Endpoint URL
              </label>
              <input
                type="text"
                className="search-input"
                style={{ width: '100%', backgroundColor: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.55rem', marginTop: '0.2rem' }}
                placeholder="https://omnibox.internal/webhook/custom-app"
                value={webhookUrl}
                onChange={e => setWebhookUrl(e.target.value)}
              />
            </div>
          )}

          {/* Form Action */}
          <button
            type="submit"
            className="btn-primary"
            style={{ width: '100%', height: 38, marginTop: '0.5rem' }}
          >
            <Plus size={16} />
            <span>Connect & Add App</span>
          </button>
        </form>
      </div>
    </div>
  );
};
