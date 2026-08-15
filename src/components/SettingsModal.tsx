import React, { useState } from 'react';
import { 
  X, 
  UserCheck, 
  Sliders, 
  Bell, 
  Lock, 
  Palette, 
  Globe, 
  Cpu, 
  FlaskConical, 
  Trash2, 
  Volume2, 
  VolumeX, 
  Eye, 
  Fingerprint, 
  KeyRound
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useMessages } from '../context/MessageContext';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAddAppModal: () => void;
  onOpenBiometricModal: () => void;
}

type SettingsSection = 
  | 'account' 
  | 'messages' 
  | 'notifications' 
  | 'privacy' 
  | 'ux' 
  | 'language' 
  | 'advanced' 
  | 'beta';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onOpenAddAppModal,
  onOpenBiometricModal,
}) => {
  const { settings, updateSettings, toggleTheme, toggleCognitiveMode, toggleVoiceNarration, setFontSize } = useAccessibility();
  const { integrations, toggleIntegration, setToastMessage } = useMessages();

  const [activeSection, setActiveSection] = useState<SettingsSection>('account');

  // Local Preferences State
  const [autoDeletePref, setAutoDeletePref] = useState('forever');
  const [dndEnabled, setDndEnabled] = useState(false);
  const [mfaEnabled, setMfaEnabled] = useState(true);
  const [e2eeEnabled, setE2eeEnabled] = useState(true);
  const [aiPrioritization, setAiPrioritization] = useState(true);
  const [aiSummarization, setAiSummarization] = useState(true);
  const [offlineStorageDays, setOfflineStorageDays] = useState('30');
  const [dateFormat, setDateFormat] = useState('12h');
  const [betaFeatures, setBetaFeatures] = useState({
    neuralVoice: true,
    webSockets: false,
    smartReplyAI: true,
  });

  if (!isOpen) return null;

  const showSaveToast = (msg: string) => {
    setToastMessage(msg);
  };

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'account':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Account & Login Management</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>Manage unified app credentials and biometric security options.</p>
            </div>

            {/* Connected Apps Table */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)' }}>Connected App Accounts</label>
                <button onClick={onOpenAddAppModal} className="pill-btn" style={{ fontSize: '0.75rem' }}>+ Add App</button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {integrations.slice(0, 5).map(app => (
                  <div key={app.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0.75rem', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <span className={`platform-badge platform-${app.id}`} style={{ width: 22, height: 22, fontSize: '0.65rem' }}>{app.name[0]}</span>
                      <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{app.name}</span>
                    </div>
                    <button onClick={() => toggleIntegration(app.id)} className={`pill-btn ${app.connected ? 'active' : ''}`} style={{ fontSize: '0.7rem', padding: '0.15rem 0.5rem' }}>
                      {app.connected ? 'Active' : 'Disconnected'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Secure Login Options */}
            <div style={{ backgroundColor: 'var(--bg-app)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <Fingerprint size={18} style={{ color: 'var(--low)' }} />
                  <div>
                    <h4 style={{ fontSize: '0.875rem', fontWeight: 700 }}>Biometric Login (Fingerprint / Face ID)</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>Require biometric scan to unlock inbox</span>
                  </div>
                </div>
                <button onClick={onOpenBiometricModal} className="btn-secondary" style={{ height: 28, fontSize: '0.75rem' }}>Test Scan</button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-color)', paddingTop: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <KeyRound size={18} style={{ color: 'var(--primary)' }} />
                  <div>
                    <h4 style={{ fontSize: '0.875rem', fontWeight: 700 }}>Multi-Factor Authentication (MFA)</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>2FA Security token required for login</span>
                  </div>
                </div>
                <button onClick={() => { setMfaEnabled(!mfaEnabled); showSaveToast(`MFA Status updated`); }} className={`pill-btn ${mfaEnabled ? 'active' : ''}`} style={{ fontSize: '0.75rem' }}>
                  {mfaEnabled ? 'Enabled' : 'Disabled'}
                </button>
              </div>
            </div>

            {/* Session Management */}
            <button onClick={() => showSaveToast('Logged out from all 3 active sessions across devices.')} className="btn-secondary" style={{ color: 'var(--critical)', borderColor: 'var(--critical)', justifyContent: 'center' }}>
              Log Out From All Active Devices
            </button>
          </div>
        );

      case 'messages':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Message Management & Auto-Rules</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>Prioritization rules, categories, and retention preferences.</p>
            </div>

            {/* Retention Preference */}
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem', display: 'block' }}>
                Archiving & Auto-Delete Preferences
              </label>
              <select className="pill-btn" style={{ width: '100%', padding: '0.55rem' }} value={autoDeletePref} onChange={e => { setAutoDeletePref(e.target.value); showSaveToast('Retention rule saved'); }}>
                <option value="forever">Keep all messages indefinitely</option>
                <option value="7days">Auto-archive messages older than 7 days</option>
                <option value="30days">Auto-delete read promotional messages after 30 days</option>
              </select>
            </div>

            {/* Quick Priorities */}
            <div style={{ backgroundColor: 'var(--bg-app)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Active Prioritization Strategy</h4>
              <ul style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '0.35rem', paddingLeft: '1.2rem' }}>
                <li>⚡ Security OTP codes automatically pinned to top (Critical)</li>
                <li>💼 Work emails & design specifications tagged High Priority</li>
                <li>🏷️ Newsletters and promotional offers demoted to Low Priority</li>
              </ul>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Notifications & Custom Alerts</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>Unified notification engine and Do Not Disturb schedules.</p>
            </div>

            {/* DND Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Do Not Disturb (DND) Mode</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>Silence all non-urgent incoming alerts</span>
              </div>
              <button onClick={() => { setDndEnabled(!dndEnabled); showSaveToast(`DND ${!dndEnabled ? 'Enabled' : 'Disabled'}`); }} className={`btn-primary ${dndEnabled ? '' : 'btn-secondary'}`} style={{ height: 32, fontSize: '0.75rem' }}>
                {dndEnabled ? 'DND Active' : 'Enable DND'}
              </button>
            </div>

            {/* App Alerts List */}
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-main)', marginBottom: '0.35rem', display: 'block' }}>Per-App Alert Preferences</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {integrations.slice(0, 4).map(app => (
                  <div key={app.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.45rem 0.75rem', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{app.name}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700 }}>Sound & Vibration ON</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Privacy & End-to-End Encryption</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>Zero-knowledge architecture & local data cache controls.</p>
            </div>

            {/* E2EE Toggle */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>256-Bit AES End-to-End Encryption</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--low)' }}>Master Encryption Active</span>
              </div>
              <button onClick={() => { setE2eeEnabled(!e2eeEnabled); showSaveToast('Encryption preference updated'); }} className={`pill-btn ${e2eeEnabled ? 'active' : ''}`}>
                {e2eeEnabled ? 'E2EE Master ON' : 'OFF'}
              </button>
            </div>

            {/* Clear Cache */}
            <button onClick={() => showSaveToast('Local message cache cleared cleanly.')} className="btn-secondary" style={{ justifyContent: 'center' }}>
              <Trash2 size={15} style={{ color: 'var(--critical)' }} />
              <span>Clear Local Cache & Synced Logs</span>
            </button>
          </div>
        );

      case 'ux':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>User Experience & Accessibility</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>Theme tokens, font scale, voice reader, and cognitive Focus Mode.</p>
            </div>

            {/* Voice Narration Switch */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.85rem', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <div>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 700 }}>Screen Reader Voice Narration</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>Spoken feedback for clicks & messages</span>
              </div>
              <button onClick={toggleVoiceNarration} className={`pill-btn ${settings.screenReaderVoiceEnabled ? 'active' : ''}`}>
                {settings.screenReaderVoiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
                <span>{settings.screenReaderVoiceEnabled ? 'Voice ON' : 'Muted'}</span>
              </button>
            </div>

            {/* Theme Picker */}
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.35rem', display: 'block' }}>Theme Selector</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                <button onClick={toggleTheme} className="pill-btn" style={{ justifyContent: 'center' }}>Cycle Active Theme ({settings.theme})</button>
                <button onClick={toggleCognitiveMode} className={`pill-btn ${settings.simplifiedCognitiveMode ? 'active' : ''}`} style={{ justifyContent: 'center' }}>
                  <Eye size={14} /> Focus Mode ({settings.simplifiedCognitiveMode ? 'ON' : 'OFF'})
                </button>
              </div>
            </div>

            {/* Font Size */}
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.35rem', display: 'block' }}>Font Scaling</label>
              <div style={{ display: 'flex', gap: '0.4rem' }}>
                <button onClick={() => setFontSize('normal')} className={`pill-btn ${settings.fontSize === 'normal' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center' }}>Normal</button>
                <button onClick={() => setFontSize('large')} className={`pill-btn ${settings.fontSize === 'large' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center' }}>Large</button>
                <button onClick={() => setFontSize('xlarge')} className={`pill-btn ${settings.fontSize === 'xlarge' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center' }}>Extra Large</button>
              </div>
            </div>
          </div>
        );

      case 'language':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Language & Regional Preferences</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>Multi-language translation engine & date formats.</p>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.35rem', display: 'block' }}>Target Translation Language</label>
              <select className="pill-btn" style={{ width: '100%', padding: '0.55rem' }} value={settings.targetLanguage} onChange={e => { updateSettings({ targetLanguage: e.target.value }); showSaveToast(`Language set to ${e.target.value}`); }}>
                <option value="English">English</option>
                <option value="Spanish">Spanish (Español)</option>
                <option value="French">French (Français)</option>
                <option value="German">German (Deutsch)</option>
                <option value="Japanese">Japanese (日本語)</option>
                <option value="Hindi">Hindi (हिन्दी)</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.35rem', display: 'block' }}>Regional Time Display Format</label>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => { setDateFormat('12h'); showSaveToast('12-Hour AM/PM format set'); }} className={`pill-btn ${dateFormat === '12h' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center' }}>12-Hour (3:00 PM)</button>
                <button onClick={() => { setDateFormat('24h'); showSaveToast('24-Hour format set'); }} className={`pill-btn ${dateFormat === '24h' ? 'active' : ''}`} style={{ flex: 1, justifyContent: 'center' }}>24-Hour (15:00)</button>
              </div>
            </div>
          </div>
        );

      case 'advanced':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Advanced & AI Features</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>AI priority engine, summarization, and offline storage.</p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>AI-Powered Smart Prioritization</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>Auto-ranks urgent OTPs & emails</span>
              </div>
              <button onClick={() => setAiPrioritization(!aiPrioritization)} className={`pill-btn ${aiPrioritization ? 'active' : ''}`}>
                {aiPrioritization ? 'AI ON' : 'OFF'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
              <div>
                <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>Message Summarization</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>Summarize long email threads</span>
              </div>
              <button onClick={() => setAiSummarization(!aiSummarization)} className={`pill-btn ${aiSummarization ? 'active' : ''}`}>
                {aiSummarization ? 'Summaries ON' : 'OFF'}
              </button>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, marginBottom: '0.35rem', display: 'block' }}>Offline Local Storage Window</label>
              <select className="pill-btn" style={{ width: '100%', padding: '0.55rem' }} value={offlineStorageDays} onChange={e => { setOfflineStorageDays(e.target.value); showSaveToast('Offline cache window updated'); }}>
                <option value="7">Store 7 days of messages locally</option>
                <option value="30">Store 30 days of messages locally</option>
                <option value="unlimited">Store unlimited local history</option>
              </select>
            </div>
          </div>
        );

      case 'beta':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Beta Features & Experimental Labs</h3>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>Preview upcoming capabilities before public release.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>Neural Voice Speech Synthesis</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>Ultra-realistic human voice reader</span>
                </div>
                <button onClick={() => setBetaFeatures(prev => ({ ...prev, neuralVoice: !prev.neuralVoice }))} className={`pill-btn ${betaFeatures.neuralVoice ? 'active' : ''}`}>
                  {betaFeatures.neuralVoice ? 'Beta ON' : 'OFF'}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.75rem', backgroundColor: 'var(--bg-app)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <h4 style={{ fontSize: '0.85rem', fontWeight: 700 }}>Live WebSocket Push Relay</h4>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>Sub-millisecond real-time sync</span>
                </div>
                <button onClick={() => setBetaFeatures(prev => ({ ...prev, webSockets: !prev.webSockets }))} className={`pill-btn ${betaFeatures.webSockets ? 'active' : ''}`}>
                  {betaFeatures.webSockets ? 'Beta ON' : 'OFF'}
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="settings-modal-title">
      <div className="modal-content" style={{ maxWidth: 820, height: 560, maxHeight: '90vh', flexDirection: 'row' }} onClick={e => e.stopPropagation()}>
        {/* Settings Navigation Sidebar */}
        <div style={{ width: 220, backgroundColor: 'var(--bg-sidebar)', borderRight: '1px solid var(--border-color)', padding: '0.85rem 0.5rem', display: 'flex', flexDirection: 'column', gap: '0.2rem', flexShrink: 0 }}>
          <div style={{ padding: '0 0.5rem 0.85rem 0.5rem', borderBottom: '1px solid var(--border-color)', marginBottom: '0.5rem' }}>
            <h2 id="settings-modal-title" style={{ fontSize: '1.05rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              ⚙️ Settings Hub
            </h2>
          </div>

          <button onClick={() => setActiveSection('account')} className={`sidebar-item ${activeSection === 'account' ? 'active' : ''}`} style={{ fontSize: '0.8rem' }}>
            <UserCheck size={16} /> Account & Login
          </button>
          <button onClick={() => setActiveSection('messages')} className={`sidebar-item ${activeSection === 'messages' ? 'active' : ''}`} style={{ fontSize: '0.8rem' }}>
            <Sliders size={16} /> Message Rules
          </button>
          <button onClick={() => setActiveSection('notifications')} className={`sidebar-item ${activeSection === 'notifications' ? 'active' : ''}`} style={{ fontSize: '0.8rem' }}>
            <Bell size={16} /> Notifications
          </button>
          <button onClick={() => setActiveSection('privacy')} className={`sidebar-item ${activeSection === 'privacy' ? 'active' : ''}`} style={{ fontSize: '0.8rem' }}>
            <Lock size={16} /> Privacy & E2EE
          </button>
          <button onClick={() => setActiveSection('ux')} className={`sidebar-item ${activeSection === 'ux' ? 'active' : ''}`} style={{ fontSize: '0.8rem' }}>
            <Palette size={16} /> UX & Accessibility
          </button>
          <button onClick={() => setActiveSection('language')} className={`sidebar-item ${activeSection === 'language' ? 'active' : ''}`} style={{ fontSize: '0.8rem' }}>
            <Globe size={16} /> Language & Region
          </button>
          <button onClick={() => setActiveSection('advanced')} className={`sidebar-item ${activeSection === 'advanced' ? 'active' : ''}`} style={{ fontSize: '0.8rem' }}>
            <Cpu size={16} /> Advanced & AI
          </button>
          <button onClick={() => setActiveSection('beta')} className={`sidebar-item ${activeSection === 'beta' ? 'active' : ''}`} style={{ fontSize: '0.8rem' }}>
            <FlaskConical size={16} /> Beta & Labs
          </button>
        </div>

        {/* Settings Detail Content Panel */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-card)' }}>
          <div className="modal-header">
            <span style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-subtle)' }}>
              Omnibox Core Configuration
            </span>
            <button onClick={onClose} className="icon-btn" aria-label="Close settings modal">
              <X size={16} />
            </button>
          </div>

          <div className="modal-body" style={{ flex: 1, overflowY: 'auto' }}>
            {renderSectionContent()}
          </div>
        </div>
      </div>
    </div>
  );
};
