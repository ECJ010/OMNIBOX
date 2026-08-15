import React from 'react';
import { 
  Inbox, 
  Search, 
  Mic, 
  Sun, 
  Moon, 
  Eye, 
  ShieldCheck, 
  Sparkles,
  Plus,
  X,
  Fingerprint,
  PanelLeftClose,
  PanelLeft,
  Volume2,
  VolumeX,
  Settings
} from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { useMessages } from '../context/MessageContext';

interface NavbarProps {
  isSidebarOpen: boolean;
  onToggleSidebar: () => void;
  onOpenVoiceAssistant: () => void;
  onOpenSecurityModal: () => void;
  onOpenAddAppModal: () => void;
  onOpenBiometricModal: () => void;
  onOpenSettingsModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isSidebarOpen,
  onToggleSidebar,
  onOpenVoiceAssistant,
  onOpenSecurityModal,
  onOpenAddAppModal,
  onOpenBiometricModal,
  onOpenSettingsModal,
}) => {
  const { settings, toggleTheme, toggleCognitiveMode, toggleVoiceNarration } = useAccessibility();
  const { filters, setFilters, simulateIncomingMessage } = useMessages();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, searchQuery: e.target.value }));
  };

  const clearSearch = () => {
    setFilters(prev => ({ ...prev, searchQuery: '' }));
  };

  return (
    <header className="navbar" role="banner">
      <div className="navbar-brand">
        {/* Toggle Sidebar Collapse Button */}
        <button
          onClick={onToggleSidebar}
          className="icon-btn"
          style={{ width: 34, height: 34, minWidth: 34, minHeight: 34, marginRight: '0.2rem' }}
          title={isSidebarOpen ? "Close Sidebar Navigation ([ shortcut)" : "Open Sidebar Navigation ([ shortcut)"}
          aria-label={isSidebarOpen ? "Collapse Sidebar" : "Expand Sidebar"}
        >
          {isSidebarOpen ? <PanelLeftClose size={18} /> : <PanelLeft size={18} style={{ color: 'var(--primary)' }} />}
        </button>

        <div className="navbar-logo-icon" aria-hidden="true">
          <Inbox size={22} />
        </div>
        <div>
          <span className="brand-text-stylish" style={{ fontSize: '1.15rem' }}>
            omni<span className="box-highlight">box</span><span className="brand-badge-dot" />
          </span>
          <span style={{ fontSize: '0.65rem', display: 'block', color: 'var(--text-subtle)', fontWeight: 600 }}>
            Unified Communication Hub
          </span>
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="search-bar" role="search">
        <Search size={18} style={{ color: 'var(--text-subtle)' }} aria-hidden="true" />
        <input
          type="text"
          id="global-search-input"
          className="search-input"
          placeholder="Search WhatsApp, LinkedIn, Email, SMS, OTPs... (Press '/' to focus)"
          value={filters.searchQuery}
          onChange={handleSearchChange}
          aria-label="Search across WhatsApp, LinkedIn, Email, SMS in one place"
        />
        {filters.searchQuery && (
          <button 
            onClick={clearSearch} 
            className="icon-btn" 
            style={{ width: 28, height: 28, minWidth: 28, minHeight: 28 }}
            aria-label="Clear search input"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {/* Action Controls & Accessibility Quick Toggles */}
      <div className="nav-actions">
        {/* Settings Center Button */}
        <button
          onClick={onOpenSettingsModal}
          className="icon-btn"
          title="Open Settings Center (Press 's' shortcut)"
          aria-label="Open Core Settings Center"
        >
          <Settings size={17} style={{ color: 'var(--primary)' }} />
        </button>

        {/* Voice Narration Sound Reader Toggle Button */}
        <button
          onClick={toggleVoiceNarration}
          className={`icon-btn ${settings.screenReaderVoiceEnabled ? 'active' : ''}`}
          title={settings.screenReaderVoiceEnabled ? "Voice narration reader is ON. Click to mute (Press 'm' shortcut)" : "Voice narration reader is OFF. Click to turn ON (Press 'm' shortcut)"}
          aria-label={settings.screenReaderVoiceEnabled ? "Mute Voice Narration Reader" : "Enable Voice Narration Reader"}
        >
          {settings.screenReaderVoiceEnabled ? <Volume2 size={17} /> : <VolumeX size={17} style={{ color: 'var(--text-subtle)' }} />}
        </button>

        {/* Biometric Shield Lock */}
        <button
          onClick={onOpenBiometricModal}
          className="icon-btn"
          title="Biometric Fingerprint / Face ID Shield Security"
          aria-label="Biometric Security Lock"
        >
          <Fingerprint size={17} style={{ color: 'var(--low)' }} />
        </button>

        {/* Add Custom App Button */}
        <button
          onClick={onOpenAddAppModal}
          className="btn-secondary"
          style={{ height: 'var(--touch-target)', padding: '0 0.75rem', fontSize: '0.8rem' }}
          title="Connect a new app, Discord, Telegram, Webhook..."
          aria-label="Add App Integration"
        >
          <Plus size={15} style={{ color: 'var(--primary)' }} />
          <span className="non-essential-ui">Add App</span>
        </button>

        {/* Live Simulator Button */}
        <button
          onClick={() => simulateIncomingMessage()}
          className="btn-primary"
          style={{ height: 'var(--touch-target)', padding: '0 0.85rem', fontSize: '0.8rem' }}
          title="Simulate an incoming message across your connected apps"
          aria-label="Simulate incoming real-time message"
        >
          <Sparkles size={15} />
          <span className="non-essential-ui">Simulate Msg</span>
        </button>

        {/* Voice Assistant Button */}
        <button
          onClick={onOpenVoiceAssistant}
          className="icon-btn"
          title="Activate Voice Command Assistant (Speech Navigation)"
          aria-label="Voice Command Assistant"
        >
          <Mic size={17} />
        </button>

        {/* Cognitive Mode Toggle */}
        <button
          onClick={toggleCognitiveMode}
          className={`icon-btn ${settings.simplifiedCognitiveMode ? 'active' : ''}`}
          title="Toggle Focus Mode (Distraction-free simplified mode)"
          aria-label={settings.simplifiedCognitiveMode ? "Disable Focus Mode" : "Enable Focus Mode"}
        >
          <Eye size={17} />
        </button>

        {/* Theme Cycler */}
        <button
          onClick={toggleTheme}
          className="icon-btn"
          title={`Theme: ${settings.theme}. Click to switch theme`}
          aria-label={`Current theme is ${settings.theme}. Click to switch theme`}
        >
          {settings.theme.includes('light') ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* Security E2EE Modal Button */}
        <button
          onClick={onOpenSecurityModal}
          className="icon-btn"
          title="Security & End-to-End Encryption Status"
          aria-label="View security and encryption status"
        >
          <ShieldCheck size={17} style={{ color: 'var(--low)' }} />
        </button>
      </div>
    </header>
  );
};
