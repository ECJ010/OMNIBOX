import React from 'react';
import { 
  Sun, 
  Moon, 
  Eye, 
  Volume2, 
  VolumeX,
  Keyboard,
  Type
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

export const AccessibilityPanel: React.FC = () => {
  const { settings, updateSettings, toggleCognitiveMode, toggleVoiceNarration, setFontSize } = useAccessibility();

  return (
    <div className="content-panel">
      <div>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Accessibility & Inclusion Center</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Customize visual contrast, typography scaling, screen reader voice synthesis, and simplified cognitive navigation.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
        {/* Voice Narration Sound Reader ON / OFF Toggle Card */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {settings.screenReaderVoiceEnabled ? (
              <Volume2 size={22} style={{ color: 'var(--low)' }} />
            ) : (
              <VolumeX size={22} style={{ color: 'var(--critical)' }} />
            )}
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Voice Reader & Narration</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                {settings.screenReaderVoiceEnabled ? 'Voice reads out button clicks & messages' : 'Voice narration is muted & silent'}
              </span>
            </div>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            When enabled, Omnibox speaks aloud when buttons are clicked, messages are opened, or incoming alerts arrive.
          </p>

          <button
            onClick={toggleVoiceNarration}
            className={`btn-primary ${settings.screenReaderVoiceEnabled ? '' : 'btn-secondary'}`}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            {settings.screenReaderVoiceEnabled ? (
              <>
                <Volume2 size={16} />
                <span>Voice Narration Reader: ENABLED</span>
              </>
            ) : (
              <>
                <VolumeX size={16} />
                <span>Voice Narration Reader: DISABLED</span>
              </>
            )}
          </button>
        </div>

        {/* Visual Themes & High Contrast Card */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Sun size={22} style={{ color: 'var(--primary)' }} />
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Visual Contrast & Themes</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>High-contrast options for visual impairments</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
            <button
              onClick={() => updateSettings({ theme: 'dark', highContrast: false })}
              className={`sidebar-item ${settings.theme === 'dark' ? 'active' : ''}`}
              style={{ justifyContent: 'center' }}
            >
              <Moon size={16} /> Dark Standard
            </button>

            <button
              onClick={() => updateSettings({ theme: 'light', highContrast: false })}
              className={`sidebar-item ${settings.theme === 'light' ? 'active' : ''}`}
              style={{ justifyContent: 'center' }}
            >
              <Sun size={16} /> Light Standard
            </button>

            <button
              onClick={() => updateSettings({ theme: 'oled-high-contrast', highContrast: true })}
              className={`sidebar-item ${settings.theme === 'oled-high-contrast' ? 'active' : ''}`}
              style={{ justifyContent: 'center', border: '2px solid yellow' }}
            >
              OLED Contrast
            </button>

            <button
              onClick={() => updateSettings({ theme: 'light-high-contrast', highContrast: true })}
              className={`sidebar-item ${settings.theme === 'light-high-contrast' ? 'active' : ''}`}
              style={{ justifyContent: 'center', border: '2px solid black' }}
            >
              Light Contrast
            </button>
          </div>
        </div>

        {/* Font Scaling & Legibility Card */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Type size={22} style={{ color: 'var(--high)' }} />
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Font Size & Typography</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>Adjust baseline font scale</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => setFontSize('normal')}
              className={`pill-btn ${settings.fontSize === 'normal' ? 'active' : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Normal (100%)
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`pill-btn ${settings.fontSize === 'large' ? 'active' : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Large (118%)
            </button>
            <button
              onClick={() => setFontSize('xlarge')}
              className={`pill-btn ${settings.fontSize === 'xlarge' ? 'active' : ''}`}
              style={{ flex: 1, justifyContent: 'center' }}
            >
              Extra Large (135%)
            </button>
          </div>
        </div>

        {/* Simplified Cognitive Mode Card */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Eye size={22} style={{ color: 'var(--low)' }} />
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Simplified Cognitive View</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>Designed for users with cognitive disabilities</span>
            </div>
          </div>

          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Hides non-essential decorative elements, increases touch target spacing to 56px, and presents clear icon labels.
          </p>

          <button
            onClick={toggleCognitiveMode}
            className={`btn-primary ${settings.simplifiedCognitiveMode ? '' : 'btn-secondary'}`}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            {settings.simplifiedCognitiveMode ? 'Cognitive Mode Enabled' : 'Enable Simplified Cognitive Mode'}
          </button>
        </div>

        {/* Screen Reader & Voice Speed Card */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Volume2 size={22} style={{ color: 'var(--medium)' }} />
            <div>
              <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Voice Reading Speech Rate</h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>Speed of text-to-speech voice playback</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <input
              type="range"
              min="0.8"
              max="1.5"
              step="0.1"
              value={settings.voiceSpeed}
              onChange={e => updateSettings({ voiceSpeed: parseFloat(e.target.value) })}
              style={{ flex: 1 }}
              aria-label="Voice reading speed rate slider"
            />
            <span style={{ fontWeight: 800, fontFamily: 'var(--font-mono)' }}>
              {settings.voiceSpeed}x
            </span>
          </div>
        </div>
      </div>

      {/* Keyboard Shortcuts Reference Cheat Sheet */}
      <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem', marginTop: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <Keyboard size={22} style={{ color: 'var(--primary)' }} />
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Screen Reader & Keyboard Shortcuts Reference</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <div className="sidebar-item" style={{ backgroundColor: 'var(--bg-app)' }}>
            <kbd style={{ backgroundColor: 'var(--bg-badge)', padding: '0.2rem 0.5rem', borderRadius: 4, fontFamily: 'var(--font-mono)' }}>M</kbd>
            <span>Toggle Voice Reader ON/OFF</span>
          </div>
          <div className="sidebar-item" style={{ backgroundColor: 'var(--bg-app)' }}>
            <kbd style={{ backgroundColor: 'var(--bg-badge)', padding: '0.2rem 0.5rem', borderRadius: 4, fontFamily: 'var(--font-mono)' }}>[</kbd>
            <span>Open/Close Sidebar</span>
          </div>
          <div className="sidebar-item" style={{ backgroundColor: 'var(--bg-app)' }}>
            <kbd style={{ backgroundColor: 'var(--bg-badge)', padding: '0.2rem 0.5rem', borderRadius: 4, fontFamily: 'var(--font-mono)' }}>/</kbd>
            <span>Focus Search Bar</span>
          </div>
          <div className="sidebar-item" style={{ backgroundColor: 'var(--bg-app)' }}>
            <kbd style={{ backgroundColor: 'var(--bg-badge)', padding: '0.2rem 0.5rem', borderRadius: 4, fontFamily: 'var(--font-mono)' }}>V</kbd>
            <span>Voice Assistant</span>
          </div>
        </div>
      </div>
    </div>
  );
};
