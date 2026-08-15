import React, { createContext, useContext, useState, useEffect } from 'react';
import type { UserAccessibilitySettings } from '../types/message';
import { speakText, stopSpeaking } from '../utils/speechUtils';

interface AccessibilityContextType {
  settings: UserAccessibilitySettings;
  updateSettings: (newSettings: Partial<UserAccessibilitySettings>) => void;
  toggleTheme: () => void;
  toggleCognitiveMode: () => void;
  toggleVoiceNarration: () => void;
  setFontSize: (size: 'normal' | 'large' | 'xlarge') => void;
  announceToScreenReader: (message: string) => void;
  activeAnnouncement: string;
  isVoiceAssistantActive: boolean;
  setIsVoiceAssistantActive: (active: boolean) => void;
}

const DEFAULT_SETTINGS: UserAccessibilitySettings = {
  highContrast: false,
  theme: 'dark',
  fontSize: 'normal',
  simplifiedCognitiveMode: false,
  screenReaderVoiceEnabled: true,
  voiceSpeed: 1.0,
  largeTouchTargets: false,
  reduceMotion: false,
  soundAlertsEnabled: true,
  vibrationAlertsEnabled: true,
  autoTranslateIncoming: true,
  targetLanguage: 'English',
};

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<UserAccessibilitySettings>(() => {
    const saved = localStorage.getItem('omnibox_accessibility_settings');
    if (saved) {
      try { 
        return {
          ...DEFAULT_SETTINGS,
          ...JSON.parse(saved)
        }; 
      } catch (e) { /* fallback */ }
    }
    return DEFAULT_SETTINGS;
  });

  const [activeAnnouncement, setActiveAnnouncement] = useState<string>('');
  const [isVoiceAssistantActive, setIsVoiceAssistantActive] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem('omnibox_accessibility_settings', JSON.stringify(settings));

    const root = document.documentElement;
    root.setAttribute('data-theme', settings.theme);
    root.setAttribute('data-font-size', settings.fontSize);
    root.setAttribute('data-cognitive', settings.simplifiedCognitiveMode ? 'true' : 'false');
    root.setAttribute('data-high-contrast', settings.highContrast ? 'true' : 'false');
  }, [settings]);

  const updateSettings = (newSettings: Partial<UserAccessibilitySettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const toggleTheme = () => {
    setSettings(prev => {
      let nextTheme: UserAccessibilitySettings['theme'] = 'dark';
      if (prev.theme === 'dark') nextTheme = 'light';
      else if (prev.theme === 'light') nextTheme = 'oled-high-contrast';
      else if (prev.theme === 'oled-high-contrast') nextTheme = 'light-high-contrast';
      else nextTheme = 'dark';

      const isHighContrast = nextTheme.includes('high-contrast');
      return { ...prev, theme: nextTheme, highContrast: isHighContrast };
    });
  };

  const toggleCognitiveMode = () => {
    setSettings(prev => {
      const nextMode = !prev.simplifiedCognitiveMode;
      const announcement = nextMode 
        ? "Simplified cognitive view enabled. Distraction-free larger layout active." 
        : "Standard timeline layout enabled.";
      announceToScreenReader(announcement);
      return { ...prev, simplifiedCognitiveMode: nextMode };
    });
  };

  const toggleVoiceNarration = () => {
    setSettings(prev => {
      const nextState = !prev.screenReaderVoiceEnabled;
      if (!nextState) {
        stopSpeaking();
      }
      return { ...prev, screenReaderVoiceEnabled: nextState };
    });
  };

  const setFontSize = (size: 'normal' | 'large' | 'xlarge') => {
    setSettings(prev => ({ ...prev, fontSize: size }));
    announceToScreenReader(`Font size changed to ${size}`);
  };

  const announceToScreenReader = (message: string) => {
    setActiveAnnouncement(message);
    if (settings.screenReaderVoiceEnabled) {
      speakText(message, settings.voiceSpeed);
    }
    setTimeout(() => setActiveAnnouncement(''), 4000);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        updateSettings,
        toggleTheme,
        toggleCognitiveMode,
        toggleVoiceNarration,
        setFontSize,
        announceToScreenReader,
        activeAnnouncement,
        isVoiceAssistantActive,
        setIsVoiceAssistantActive,
      }}
    >
      {children}
      <div 
        aria-live="assertive" 
        aria-atomic="true" 
        className="sr-only" 
        id="omnibox-live-region"
      >
        {activeAnnouncement}
      </div>
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
