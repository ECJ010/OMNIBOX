import React, { useState, useEffect } from 'react';
import { AccessibilityProvider, useAccessibility } from './context/AccessibilityContext';
import { MessageProvider } from './context/MessageContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import type { ActiveTab } from './components/Sidebar';
import { MessageTimeline } from './components/MessageTimeline';
import { MessageDetailModal } from './components/MessageDetailModal';
import { VoiceAssistantModal } from './components/VoiceAssistantModal';
import { IntegrationsHub } from './components/IntegrationsHub';
import { AccessibilityPanel } from './components/AccessibilityPanel';
import { PriorityEngineModal } from './components/PriorityEngineModal';
import { SecurityModal } from './components/SecurityModal';
import { AddAppModal } from './components/AddAppModal';
import { BiometricModal } from './components/BiometricModal';
import { ProductivityPanel } from './components/ProductivityPanel';
import { SettingsModal } from './components/SettingsModal';
import { LandingPage } from './components/LandingPage';
import { Toast } from './components/Toast';
import type { OmniboxMessage } from './types/message';

const MainLayout: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('timeline');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState<OmniboxMessage | null>(null);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isSecurityModalOpen, setIsSecurityModalOpen] = useState(false);
  const [isAddAppModalOpen, setIsAddAppModalOpen] = useState(false);
  const [isBiometricModalOpen, setIsBiometricModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isLocked, setIsLocked] = useState(false);

  const { toggleVoiceNarration } = useAccessibility();

  // Global Keyboard Navigation Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return;
      }

      if (e.key === '[') {
        e.preventDefault();
        setIsSidebarOpen(prev => !prev);
      } else if (e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setIsSettingsModalOpen(prev => !prev);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleVoiceNarration();
      } else if (e.key === '/') {
        e.preventDefault();
        const searchInput = document.getElementById('global-search-input');
        if (searchInput) searchInput.focus();
      } else if (e.key === 'v' || e.key === 'V') {
        e.preventDefault();
        setIsVoiceModalOpen(prev => !prev);
      } else if (e.key === 'a' || e.key === 'A') {
        e.preventDefault();
        setIsAddAppModalOpen(prev => !prev);
      } else if (e.key === 'b' || e.key === 'B') {
        e.preventDefault();
        setIsBiometricModalOpen(true);
      } else if (e.key === 'Escape') {
        setSelectedMessage(null);
        setIsVoiceModalOpen(false);
        setIsSecurityModalOpen(false);
        setIsAddAppModalOpen(false);
        setIsBiometricModalOpen(false);
        setIsSettingsModalOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [toggleVoiceNarration]);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'timeline':
      case 'urgent':
      case 'work':
      case 'personal':
      case 'promotional':
        return <MessageTimeline onOpenDetail={setSelectedMessage} />;
      case 'productivity':
        return <ProductivityPanel />;
      case 'integrations':
        return <IntegrationsHub onOpenAddAppModal={() => setIsAddAppModalOpen(true)} />;
      case 'priority':
        return <PriorityEngineModal />;
      case 'accessibility':
        return <AccessibilityPanel />;
      case 'security':
        return (
          <SecurityModal
            isOpen={true}
            onClose={() => setActiveTab('timeline')}
          />
        );
      default:
        return <MessageTimeline onOpenDetail={setSelectedMessage} />;
    }
  };

  return (
    <div className="app-container" style={{ animation: 'fadeIn 0.3s ease-in-out' }}>
      <Navbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
        onOpenVoiceAssistant={() => setIsVoiceModalOpen(true)}
        onOpenSecurityModal={() => setIsSecurityModalOpen(true)}
        onOpenAddAppModal={() => setIsAddAppModalOpen(true)}
        onOpenBiometricModal={() => setIsBiometricModalOpen(true)}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
      />

      <div className="app-main">
        <Sidebar
          isOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onOpenAddAppModal={() => setIsAddAppModalOpen(true)}
          onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        />
        {renderActiveView()}
      </div>

      {/* Modals & Overlays */}
      <MessageDetailModal
        message={selectedMessage}
        onClose={() => setSelectedMessage(null)}
      />

      <VoiceAssistantModal
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
      />

      <SecurityModal
        isOpen={isSecurityModalOpen}
        onClose={() => setIsSecurityModalOpen(false)}
      />

      <AddAppModal
        isOpen={isAddAppModalOpen}
        onClose={() => setIsAddAppModalOpen(false)}
      />

      <BiometricModal
        isOpen={isBiometricModalOpen || isLocked}
        onClose={() => setIsBiometricModalOpen(false)}
        isLocked={isLocked}
        setIsLocked={setIsLocked}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        onOpenAddAppModal={() => { setIsSettingsModalOpen(false); setIsAddAppModalOpen(true); }}
        onOpenBiometricModal={() => { setIsSettingsModalOpen(false); setIsBiometricModalOpen(true); }}
      />

      <Toast />
    </div>
  );
};

export default function App() {
  const [showLandingPage, setShowLandingPage] = useState(true);

  return (
    <AccessibilityProvider>
      <MessageProvider>
        {showLandingPage ? (
          <LandingPage onEnterApp={() => setShowLandingPage(false)} />
        ) : (
          <MainLayout />
        )}
      </MessageProvider>
    </AccessibilityProvider>
  );
}
