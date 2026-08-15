import React, { useState } from 'react';
import { 
  Lock,
  Eye,
  EyeOff,
  Mail,
  ArrowLeft,
  CheckSquare,
  ArrowDown,
  ArrowUp
} from 'lucide-react';
import { LinkedinIcon } from './PlatformIcons';
import { useAccessibility } from '../context/AccessibilityContext';
import { DotGridWaveBackground } from './DotGridWaveBackground';

interface LandingPageProps {
  onEnterApp: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp }) => {
  const { settings, announceToScreenReader } = useAccessibility();
  
  // Dedicated Screen Views: 'landing' | 'auth' | 'wizard'
  const [currentScreen, setCurrentScreen] = useState<'landing' | 'auth' | 'wizard'>('landing');
  const [wizardStep, setWizardStep] = useState<1 | 2 | 3>(1);

  // Auth Form State
  const [isSignUp, setIsSignUp] = useState(false);
  const [identifierInput, setIdentifierInput] = useState('user@omnibox.io');
  const [passwordInput, setPasswordInput] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [staySignedIn, setStaySignedIn] = useState(true);

  // Upfront Accessibility Quick Options
  const [selectedLang] = useState(settings.targetLanguage || 'English');
  const [voiceEnabled] = useState(settings.screenReaderVoiceEnabled);

  // Wizard Connected Accounts State
  const [connectedApps, setConnectedApps] = useState({
    whatsapp: true,
    linkedin: true,
    gmail: true,
    outlook: true,
    sms: true,
    slack: false,
    teams: false
  });

  // Scroll Progress & Active Section Tracker for User-Friendly Navigation
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('hero');

  // Interactive Cursor Move & 3D Tilt State
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [tilt3D, setTilt3D] = useState({ rotateX: 6, rotateY: -8 });

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });

      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      const deltaX = (e.clientX - centerX) / centerX;
      const deltaY = (e.clientY - centerY) / centerY;

      setTilt3D({
        rotateX: Number((6 - deltaY * 8).toFixed(2)),
        rotateY: Number((-8 + deltaX * 12).toFixed(2))
      });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  React.useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }

      const sections = ['hero', 'widgets', 'about-us', 'accessibility', 'features'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250 && rect.bottom >= 100) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const goToAuthScreen = (signUpMode: boolean = false) => {
    setIsSignUp(signUpMode);
    setCurrentScreen('auth');
    announceToScreenReader("Navigated to dedicated login page.");
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    announceToScreenReader("Authentication complete. Navigating to setup wizard screen.");
    setCurrentScreen('wizard');
  };

  const toggleAppConnection = (appKey: keyof typeof connectedApps) => {
    setConnectedApps(prev => ({ ...prev, [appKey]: !prev[appKey] }));
  };

  // =========================================================================
  // DEDICATED FULL-PAGE AUTHENTICATION SCREEN
  // =========================================================================
  if (currentScreen === 'auth') {
    return (
      <div 
        className="landing-page" 
        style={{ 
          minHeight: '100vh', 
          width: '100vw',
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '2rem'
        }}
      >
        {/* Top Header Bar with Back to Landing Link */}
        <div style={{ width: '100%', maxWidth: 1040, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', zIndex: 10 }}>
          <button 
            onClick={() => setCurrentScreen('landing')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.45rem',
              color: 'var(--text-muted)',
              fontSize: '0.85rem',
              fontWeight: 700,
              backgroundColor: 'rgba(15, 23, 42, 0.75)',
              padding: '0.4rem 0.9rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid rgba(255, 255, 255, 0.1)'
            }}
          >
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <img src="/logo.png" alt="Omnibox" style={{ width: 30, height: 30, borderRadius: 8 }} />
            <span style={{ fontSize: '1.1rem', fontWeight: 900, color: '#ffffff' }}>
              Omnibox
            </span>
          </div>
        </div>

        {/* 2-COLUMN DEDICATED AUTH CARD */}
        <div 
          style={{ 
            maxWidth: 1040, 
            width: '100%',
            backgroundColor: '#ffffff',
            borderRadius: 24,
            overflow: 'hidden',
            boxShadow: '0 35px 90px rgba(0, 0, 0, 0.8)',
            display: 'grid',
            gridTemplateColumns: 'repeat(12, 1fr)',
            color: '#1e293b',
            zIndex: 10
          }}
        >
          {/* LEFT COLUMN: PURPLE/EMERALD BRAND HERO SHOWCASE */}
          <div 
            style={{ 
              gridColumn: 'span 5',
              background: 'linear-gradient(145deg, #14532d 0%, #062712 100%)',
              padding: '3rem 2.2rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              color: '#ffffff',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            <div 
              style={{
                position: 'absolute',
                top: '35%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: 280,
                height: 280,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #22c55e 0%, #06b6d4 100%)',
                opacity: 0.8,
                filter: 'blur(35px)',
                zIndex: 0
              }}
            />

            <div style={{ zIndex: 2 }}>
              <h2 style={{ fontSize: '2.3rem', fontWeight: 900, letterSpacing: '-0.02em', marginBottom: '0.3rem' }}>
                Omnibox.
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.85)', fontWeight: 600 }}>
                Simplify Communication. Save Time. Stay Connected.
              </p>
            </div>

            <div style={{ position: 'relative', zIndex: 2, margin: '2.5rem 0', display: 'flex', justifyContent: 'center' }}>
              <div 
                style={{
                  width: 230,
                  backgroundColor: '#0f172a',
                  border: '4px solid #334155',
                  borderRadius: 28,
                  padding: '1.1rem 0.9rem',
                  boxShadow: '0 25px 50px rgba(0, 0, 0, 0.65)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.65rem'
                }}
              >
                <div style={{ width: 42, height: 4, borderRadius: 2, backgroundColor: '#334155', margin: '0 auto 0.4rem auto' }} />
                
                <div style={{ backgroundColor: '#1e293b', padding: '0.55rem', borderRadius: 10, borderLeft: '3.5px solid #f59e0b' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#f59e0b' }}>OTP: 894-201</span>
                  <p style={{ fontSize: '0.64rem', color: '#94a3b8' }}>Bank Security Verification</p>
                </div>

                <div style={{ backgroundColor: '#1e293b', padding: '0.55rem', borderRadius: 10, borderLeft: '3.5px solid #22c55e' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#ffffff' }}>WhatsApp • Priya</span>
                  <p style={{ fontSize: '0.64rem', color: '#94a3b8' }}>Design specs are ready...</p>
                </div>

                <div style={{ backgroundColor: '#1e293b', padding: '0.55rem', borderRadius: 10, borderLeft: '3.5px solid #0a66c2' }}>
                  <span style={{ fontSize: '0.7rem', fontWeight: 800, color: '#ffffff' }}>LinkedIn Network</span>
                  <p style={{ fontSize: '0.64rem', color: '#94a3b8' }}>New Connection Request</p>
                </div>
              </div>
            </div>

            <div style={{ zIndex: 2, display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.72rem', padding: '0.3rem 0.7rem', borderRadius: 12, backgroundColor: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(8px)', fontWeight: 700 }}>
                🔒 256-Bit E2EE Security
              </span>
              <span style={{ fontSize: '0.72rem', padding: '0.3rem 0.7rem', borderRadius: 12, backgroundColor: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(8px)', fontWeight: 700 }}>
                ♿ Voice Command Reader
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: SLEEK AUTH FORM CARD */}
          <div 
            style={{ 
              gridColumn: 'span 7',
              padding: '3.5rem 3rem',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              backgroundColor: '#ffffff'
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <div style={{ width: 48, height: 48, borderRadius: 14, backgroundColor: 'rgba(34, 197, 94, 0.1)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
                <img src="/logo.png" alt="Logo" style={{ width: 32, height: 32, borderRadius: 8 }} />
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 900, color: '#0f172a', letterSpacing: '-0.025em' }}>
                {isSignUp ? 'Create your Omnibox Account' : 'Log in to Omnibox.'}
              </h2>
              <p style={{ fontSize: '0.86rem', color: '#64748b', marginTop: '0.35rem' }}>
                {isSignUp ? 'Join 10,000+ users streamlining WhatsApp, Email & OTPs' : 'Welcome back! Sign in to access your unified messages timeline.'}
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '1.35rem' }}>
              <button
                type="button"
                onClick={handleAuthSubmit}
                style={{
                  width: '100%',
                  height: 46,
                  borderRadius: 12,
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#ffffff',
                  color: '#1e293b',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.65rem',
                  boxShadow: '0 2px 5px rgba(0, 0, 0, 0.04)'
                }}
              >
                <span style={{ fontSize: '1.1rem' }}>🌐</span>
                <span>Login with Google</span>
              </button>

              <button
                type="button"
                onClick={handleAuthSubmit}
                style={{
                  width: '100%',
                  height: 46,
                  borderRadius: 12,
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#ffffff',
                  color: '#1e293b',
                  fontSize: '0.88rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.65rem',
                  boxShadow: '0 2px 5px rgba(0, 0, 0, 0.04)'
                }}
              >
                <LinkedinIcon size={18} color="#0a66c2" />
                <span>Login with LinkedIn</span>
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', margin: '0.5rem 0 1.35rem 0' }}>
              <span style={{ flex: 1, height: 1, backgroundColor: '#e2e8f0' }} />
              <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 600 }}>or</span>
              <span style={{ flex: 1, height: 1, backgroundColor: '#e2e8f0' }} />
            </div>

            <form onSubmit={handleAuthSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
              <div>
                <div style={{ position: 'relative' }}>
                  <Mail size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input
                    type="text"
                    required
                    value={identifierInput}
                    onChange={e => setIdentifierInput(e.target.value)}
                    style={{
                      width: '100%',
                      height: 48,
                      backgroundColor: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      borderRadius: 12,
                      padding: '0 1rem 0 2.7rem',
                      fontSize: '0.88rem',
                      color: '#0f172a',
                      fontWeight: 600,
                      outline: 'none'
                    }}
                    placeholder="Email Address or Phone Number"
                  />
                </div>
              </div>

              <div>
                <div style={{ position: 'relative' }}>
                  <Lock size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={passwordInput}
                    onChange={e => setPasswordInput(e.target.value)}
                    style={{
                      width: '100%',
                      height: 48,
                      backgroundColor: '#f8fafc',
                      border: '1px solid #cbd5e1',
                      borderRadius: 12,
                      padding: '0 2.7rem 0 2.7rem',
                      fontSize: '0.88rem',
                      color: '#0f172a',
                      fontWeight: 600,
                      outline: 'none'
                    }}
                    placeholder="Password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.82rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', color: '#64748b', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={staySignedIn}
                    onChange={e => setStaySignedIn(e.target.checked)}
                    style={{ accentColor: '#22c55e' }}
                  />
                  <span>Remember me</span>
                </label>
                <span style={{ color: '#64748b', fontWeight: 600, textDecoration: 'underline', cursor: 'pointer' }}>
                  Forgot your password?
                </span>
              </div>

              <button
                type="submit"
                style={{
                  width: '100%',
                  height: 50,
                  backgroundColor: '#16a34a',
                  color: '#ffffff',
                  fontSize: '0.98rem',
                  fontWeight: 900,
                  letterSpacing: '0.04em',
                  borderRadius: 12,
                  boxShadow: '0 8px 24px rgba(34, 197, 94, 0.45)',
                  marginTop: '0.4rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.45rem'
                }}
              >
                <span>{isSignUp ? 'REGISTER NOW' : 'LOGIN TO UNIFIED INBOX →'}</span>
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '1.75rem', fontSize: '0.85rem', color: '#64748b' }}>
              {isSignUp ? (
                <span>Already have an account? <strong style={{ color: '#16a34a', cursor: 'pointer' }} onClick={() => setIsSignUp(false)}>Log In</strong></span>
              ) : (
                <span>Don't have an account? <strong style={{ color: '#16a34a', cursor: 'pointer' }} onClick={() => setIsSignUp(true)}>Register</strong></span>
              )}
            </div>

          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // DEDICATED FULL-PAGE SETUP WIZARD SCREEN
  // =========================================================================
  if (currentScreen === 'wizard') {
    return (
      <div 
        className="landing-page"
        style={{ 
          minHeight: '100vh', 
          width: '100vw',
          display: 'flex', 
          flexDirection: 'column',
          alignItems: 'center', 
          justifyContent: 'center',
          padding: '2rem'
        }}
      >
        <div 
          style={{ 
            maxWidth: 620, 
            width: '100%',
            backgroundColor: 'rgba(8, 24, 14, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(74, 222, 128, 0.4)',
            borderRadius: 'var(--radius-lg)',
            padding: '2.5rem',
            boxShadow: '0 30px 80px rgba(0, 0, 0, 0.85)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
            zIndex: 10
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 800, color: '#4ade80' }}>
              Step {wizardStep} of 3: {wizardStep === 1 ? 'Connect Accounts' : wizardStep === 2 ? 'Prioritization Rules' : 'Accessibility Preferences'}
            </span>
            <div style={{ display: 'flex', gap: '0.35rem' }}>
              <span style={{ width: 30, height: 5, borderRadius: 3, backgroundColor: wizardStep >= 1 ? '#4ade80' : 'rgba(255, 255, 255, 0.15)' }} />
              <span style={{ width: 30, height: 5, borderRadius: 3, backgroundColor: wizardStep >= 2 ? '#4ade80' : 'rgba(255, 255, 255, 0.15)' }} />
              <span style={{ width: 30, height: 5, borderRadius: 3, backgroundColor: wizardStep >= 3 ? '#4ade80' : 'rgba(255, 255, 255, 0.15)' }} />
            </div>
          </div>

          {wizardStep === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff', marginBottom: '0.35rem' }}>
                  Connect Your Messaging Accounts
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>
                  Select the messaging channels you want to aggregate into your unified inbox.
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                {Object.entries(connectedApps).map(([key, isConnected]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => toggleAppConnection(key as keyof typeof connectedApps)}
                    style={{
                      backgroundColor: isConnected ? 'rgba(34, 197, 94, 0.18)' : 'var(--bg-app)',
                      border: `1px solid ${isConnected ? '#4ade80' : 'var(--border-color)'}`,
                      borderRadius: 'var(--radius-md)',
                      padding: '0.75rem 0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textTransform: 'capitalize',
                      fontSize: '0.88rem',
                      fontWeight: 700,
                      color: isConnected ? '#ffffff' : 'var(--text-muted)'
                    }}
                  >
                    <span>{key}</span>
                    {isConnected ? <CheckSquare size={16} style={{ color: '#4ade80' }} /> : <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>Connect</span>}
                  </button>
                ))}
              </div>

              <button 
                type="button" 
                onClick={() => setWizardStep(2)} 
                className="landing-pill-btn" 
                style={{ height: 48, justifyContent: 'center', fontWeight: 800, fontSize: '0.95rem', marginTop: '0.5rem' }}
              >
                <span>Continue to Priorities →</span>
              </button>
            </div>
          )}

          {wizardStep === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff', marginBottom: '0.35rem' }}>
                  Smart Prioritization Rules
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>
                  OTPs and urgent security codes are automatically pinned to the top of your timeline.
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>2FA OTP Code Auto-Extraction</span>
                  <span className="badge" style={{ backgroundColor: 'rgba(34, 197, 94, 0.2)', color: '#4ade80' }}>ENABLED</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>Work Email & Urgent Alerts First</span>
                  <span className="badge" style={{ backgroundColor: 'rgba(34, 197, 94, 0.2)', color: '#4ade80' }}>ENABLED</span>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button type="button" onClick={() => setWizardStep(1)} className="btn-secondary" style={{ flex: 1, height: 46, justifyContent: 'center' }}>
                  ← Back
                </button>
                <button type="button" onClick={() => setWizardStep(3)} className="landing-pill-btn" style={{ flex: 2, height: 46, justifyContent: 'center', fontWeight: 800 }}>
                  <span>Continue to Accessibility →</span>
                </button>
              </div>
            </div>
          )}

          {wizardStep === 3 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: '#ffffff', marginBottom: '0.35rem' }}>
                  Confirm Accessibility Settings
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-subtle)' }}>
                  Your screen reader voice, font size, and contrast options are configured.
                </p>
              </div>

              <div style={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span>Screen Reader Voice Narration</span>
                  <strong>{voiceEnabled ? '🔊 Active' : '🔇 Off'}</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span>Selected Font Scale</span>
                  <strong style={{ textTransform: 'capitalize' }}>{settings.fontSize}</strong>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <span>Language</span>
                  <strong>{selectedLang}</strong>
                </div>
              </div>

              <button 
                type="button" 
                onClick={onEnterApp} 
                className="landing-pill-btn" 
                style={{ height: 50, justifyContent: 'center', fontWeight: 900, fontSize: '1rem' }}
              >
                <span>Launch Unified Inbox →</span>
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // MAIN ENTRY PAGE (DYNAMIC ANIMATED MATRIX DYNAMIC SERVER VAULT REPLICA)
  // =========================================================================
  return (
    <div className="landing-page">
      
      {/* LAYER 1: DYNAMIC ANIMATED BACKGROUND IMAGE PAN & ZOOM */}
      <div className="animated-bg-layer" />

      {/* LAYER 2: REAL-TIME GPU DOT GRID MATRIX TRAVELING WAVE BACKGROUND */}
      <DotGridWaveBackground mouseInteraction={true} />

      {/* LAYER 3: PULSING SPOTLIGHT AMBIENT BREATHING OVERLAY */}
      <div className="spotlight-pulse-overlay" />

      {/* LAYER 3: RISING CYBER DATA BEAMS */}
      <div className="matrix-laser-beam" style={{ left: '15%', animationDelay: '0s' }} />
      <div className="matrix-laser-beam" style={{ left: '50%', animationDelay: '2.2s' }} />
      <div className="matrix-laser-beam" style={{ left: '85%', animationDelay: '4.2s' }} />

      {/* LAYER 4: DRIFTING MATRIX PARTICLES */}
      <div className="matrix-particle" style={{ left: '12%', animationDelay: '0.5s' }} />
      <div className="matrix-particle" style={{ left: '35%', animationDelay: '3.1s' }} />
      <div className="matrix-particle" style={{ left: '68%', animationDelay: '1.8s' }} />
      <div className="matrix-particle" style={{ left: '88%', animationDelay: '5.2s' }} />

      {/* INTERACTIVE CUSTOM GLOW CURSOR FOLLOWER */}
      <div 
        className="cursor-glow-follower" 
        style={{ 
          left: mousePos.x, 
          top: mousePos.y,
          opacity: mousePos.x > 0 ? 1 : 0
        }} 
      />

      {/* TOP GLOWING SCROLL PROGRESS BAR */}
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: 3,
          width: `${scrollProgress}%`,
          backgroundColor: '#4ade80',
          boxShadow: '0 0 10px #22c55e',
          zIndex: 100,
          transition: 'width 0.08s linear'
        }} 
      />

      {/* RIGHT SIDE FLOATING SECTION DOT NAVIGATION */}
      <aside 
        style={{
          position: 'fixed',
          right: '1.2rem',
          top: '50%',
          transform: 'translateY(-50%)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.85rem',
          zIndex: 80,
          backgroundColor: 'rgba(8, 26, 15, 0.75)',
          padding: '0.7rem 0.45rem',
          borderRadius: 9999,
          border: '1px solid rgba(74, 222, 128, 0.3)',
          backdropFilter: 'blur(12px)'
        }}
        aria-label="Section Quick Jump"
      >
        {[
          { id: 'hero', label: 'Home' },
          { id: 'widgets', label: 'Overview' },
          { id: 'about-us', label: 'About Us' },
          { id: 'accessibility', label: 'Accessibility' },
          { id: 'features', label: 'Features' }
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            title={item.label}
            style={{
              width: activeSection === item.id ? 10 : 6,
              height: activeSection === item.id ? 10 : 6,
              borderRadius: '50%',
              backgroundColor: activeSection === item.id ? '#4ade80' : 'rgba(255, 255, 255, 0.3)',
              border: 'none',
              cursor: 'pointer',
              boxShadow: activeSection === item.id ? '0 0 10px #22c55e' : 'none',
              transition: 'all 0.25s ease',
              margin: '0 auto',
              padding: 0
            }}
          />
        ))}
      </aside>

      {/* FLOATING TOP GLASS NAVBAR CAPSULE */}
      <header className="landing-navbar">
        {/* Left Logo */}
        <div 
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer' }}
          onClick={() => scrollToSection('hero')}
        >
          <div style={{ width: 34, height: 34, borderRadius: 10, backgroundColor: 'rgba(34, 197, 94, 0.22)', border: '1px solid rgba(74, 222, 128, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: '1.15rem' }}>🧊</span>
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
            Omnibox
          </span>
        </div>

        {/* Center Nav Links */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1.8rem', fontSize: '0.88rem', fontWeight: 600, color: '#cbd5e1' }}>
          <span style={{ cursor: 'pointer', color: '#ffffff', fontWeight: 700 }} onClick={() => scrollToSection('hero')}>
            Home
          </span>
          <span style={{ cursor: 'pointer' }} onClick={() => scrollToSection('about-us')}>
            About us
          </span>
          <span style={{ cursor: 'pointer' }} onClick={() => scrollToSection('accessibility')}>
            Accessibility
          </span>
          <span style={{ cursor: 'pointer' }} onClick={() => scrollToSection('features')}>
            Features
          </span>
        </nav>

        {/* Right Log In Capsule Button */}
        <button
          onClick={() => goToAuthScreen(false)}
          style={{
            height: 38,
            padding: '0 1.35rem',
            fontSize: '0.85rem',
            fontWeight: 800,
            borderRadius: 9999,
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            color: '#0f172a',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            boxShadow: '0 4px 18px rgba(255, 255, 255, 0.4)',
            cursor: 'pointer'
          }}
        >
          <span style={{ fontSize: '0.95rem' }}>🔐</span>
          <span>Log In</span>
        </button>
      </header>

      {/* HERO SECTION */}
      <main id="hero" style={{ width: '100%', maxWidth: 1200, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', zIndex: 10, padding: '0.5rem 1.5rem 2rem 1.5rem' }}>
        
        {/* Main Headline */}
        <h1 className="font-press-start" style={{ fontSize: '2.1rem', lineHeight: 1.5, color: '#ffffff', marginBottom: '1.2rem', maxWidth: 1080, textAlign: 'center' }}>
          Simplify Communication. <span className="text-gradient-emerald">Save</span><br />
          <span className="text-gradient-emerald" style={{ display: 'block', margin: '0.25rem 0' }}>Time.</span>
          <span className="text-gradient-emerald">Stay Connected.</span>
        </h1>

        {/* Subtitle */}
        <p style={{ fontSize: '1.05rem', fontWeight: 500, color: 'rgba(255, 255, 255, 0.78)', marginBottom: '1.5rem', maxWidth: 680, lineHeight: 1.5 }}>
          No more switching between apps. View, prioritize, and reply to every message in one simple place.
        </p>

        {/* Shiny Metallic Green Capsule CTA Button */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem', marginBottom: '2rem' }}>
          <button
            onClick={() => goToAuthScreen(true)}
            className="landing-pill-btn"
          >
            <span>Schedule a demo</span>
          </button>

          {/* Smooth Scroll Indicator Button */}
          <button
            onClick={() => scrollToSection('widgets')}
            className="scroll-indicator-pill"
          >
            <span>Scroll to Explore</span>
            <ArrowDown size={14} />
          </button>
        </div>

        {/* =========================================================================
            SPLIT SHOWCASE: LEFT TEXT & METRICS + RIGHT 3D GLASS SLAB (MATCHING REQUEST)
            ========================================================================= */}
        <div id="widgets" style={{ width: '100%', maxWidth: 1100, margin: '1rem auto 0 auto', display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: '2rem', alignItems: 'center' }}>
          
          {/* LEFT SIDE: SUBTITLE & 2x2 METRICS GRID */}
          <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            
            <p style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', lineHeight: 1.4, letterSpacing: '-0.01em' }}>
              Designed for smarter messaging, faster replies, and seamless communication.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.85rem', marginTop: '0.25rem' }}>
              {/* Metric 1 */}
              <div className="landing-glass-card" style={{ padding: '1.1rem 1rem', textAlign: 'left', backgroundColor: 'rgba(8, 24, 14, 0.9)', border: '1px solid rgba(74, 222, 128, 0.35)' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Time Saved</span>
                <h3 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#4ade80', lineHeight: 1, marginTop: '0.35rem' }}>30%</h3>
              </div>

              {/* Metric 2 */}
              <div className="landing-glass-card" style={{ padding: '1.1rem 1rem', textAlign: 'left', backgroundColor: 'rgba(8, 24, 14, 0.9)', border: '1px solid rgba(74, 222, 128, 0.35)' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Messages Unified</span>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 900, color: '#4ade80', lineHeight: 1.25, marginTop: '0.45rem' }}>5+ apps in one inbox</h3>
              </div>

              {/* Metric 3 */}
              <div className="landing-glass-card" style={{ padding: '1.1rem 1rem', textAlign: 'left', backgroundColor: 'rgba(8, 24, 14, 0.9)', border: '1px solid rgba(74, 222, 128, 0.35)' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Urgent Alerts Accuracy</span>
                <h3 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#4ade80', lineHeight: 1, marginTop: '0.35rem' }}>99%</h3>
              </div>

              {/* Metric 4 */}
              <div className="landing-glass-card" style={{ padding: '1.1rem 1rem', textAlign: 'left', backgroundColor: 'rgba(8, 24, 14, 0.9)', border: '1px solid rgba(74, 222, 128, 0.35)' }}>
                <span style={{ fontSize: '0.74rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.6)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>Accessibility Score</span>
                <h3 style={{ fontSize: '2.2rem', fontWeight: 900, color: '#4ade80', lineHeight: 1, marginTop: '0.35rem' }}>100%</h3>
              </div>
            </div>

          </div>

          {/* RIGHT SIDE: 3D TILT GLASS SLAB IMAGE WITH GLOW */}
          <div 
            className="animate-float-slow"
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative'
            }}
          >
            {/* Soft Ambient Radial Glow Behind Slab */}
            <div style={{ position: 'absolute', width: '80%', height: '80%', background: 'radial-gradient(circle, rgba(74, 222, 128, 0.35) 0%, transparent 70%)', filter: 'blur(30px)', pointerEvents: 'none', zIndex: 0 }} />

            <img 
              src="/slab_3d_clean.png" 
              alt="Multi-Platform Connector" 
              style={{
                width: '100%',
                maxHeight: 400,
                objectFit: 'contain',
                display: 'block',
                position: 'relative',
                zIndex: 1,
                transform: `rotateX(${tilt3D.rotateX}deg) rotateY(${tilt3D.rotateY}deg)`,
                filter: 'drop-shadow(0 20px 35px rgba(0, 0, 0, 0.85)) drop-shadow(0 0 25px rgba(34, 197, 94, 0.45))',
                transition: 'transform 0.15s ease-out'
              }}
            />
          </div>

        </div>

        {/* =========================================================================
            SECTION 1: 🏢 ABOUT US
            ========================================================================= */}
        <div id="about-us" style={{ width: '100%', maxWidth: 1040, marginTop: '3.2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(34, 197, 94, 0.15)', border: '1px solid rgba(74, 222, 128, 0.4)', padding: '0.35rem 1.1rem', borderRadius: 9999, fontSize: '0.8rem', fontWeight: 800, color: '#4ade80', marginBottom: '0.75rem' }}>
            <span>🏢 ABOUT US</span>
          </div>

          <h2 style={{ fontSize: '2.1rem', fontWeight: 900, color: '#ffffff', marginBottom: '0.4rem', textAlign: 'center', letterSpacing: '-0.02em' }}>
            Why We Created Omnibox
          </h2>

          <p style={{ fontSize: '0.98rem', color: 'rgba(255, 255, 255, 0.75)', maxWidth: 640, textAlign: 'center', marginBottom: '1.6rem', lineHeight: 1.5 }}>
            Consolidating noise into focus. Empowering every user with inclusive, accessible messaging.
          </p>

          <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }}>
            {/* Card 1: Mission Statement */}
            <div className="landing-glass-card" style={{ textAlign: 'left', padding: '1.5rem' }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: 'rgba(34, 197, 94, 0.2)', border: '1px solid rgba(74, 222, 128, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: '0.9rem' }}>
                🎯
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.45rem' }}>
                Mission Statement
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                “We created Omnibox to simplify communication and make it accessible for everyone.”
              </p>
            </div>

            {/* Card 2: Problem Solved */}
            <div className="landing-glass-card" style={{ textAlign: 'left', padding: '1.5rem' }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: 'rgba(245, 158, 11, 0.2)', border: '1px solid rgba(245, 158, 11, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: '0.9rem' }}>
                ⚡
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.45rem' }}>
                Problem Solved
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                “People waste time switching between apps. Disabled users face extra barriers. We unify all messages in one place.”
              </p>
            </div>

            {/* Card 3: Vision */}
            <div className="landing-glass-card" style={{ textAlign: 'left', padding: '1.5rem' }}>
              <div style={{ width: 42, height: 42, borderRadius: 12, backgroundColor: 'rgba(56, 189, 248, 0.2)', border: '1px solid rgba(56, 189, 248, 0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', marginBottom: '0.9rem' }}>
                🌟
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.45rem' }}>
                Vision
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                “A world where communication is seamless, inclusive, and empowering for all users.”
              </p>
            </div>
          </div>

        </div>

        {/* =========================================================================
            SECTION 2: 🧑‍🦽 ACCESSIBILITY
            ========================================================================= */}
        <div id="accessibility" style={{ width: '100%', maxWidth: 1040, marginTop: '3.2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(34, 197, 94, 0.15)', border: '1px solid rgba(74, 222, 128, 0.4)', padding: '0.35rem 1.1rem', borderRadius: 9999, fontSize: '0.8rem', fontWeight: 800, color: '#4ade80', marginBottom: '0.75rem' }}>
            <span>🧑‍🦽 ACCESSIBILITY</span>
          </div>

          <h2 style={{ fontSize: '2.1rem', fontWeight: 900, color: '#ffffff', marginBottom: '0.4rem', textAlign: 'center', letterSpacing: '-0.02em' }}>
            Empowering Every User Without Barriers
          </h2>

          <p style={{ fontSize: '0.98rem', color: 'rgba(255, 255, 255, 0.75)', maxWidth: 640, textAlign: 'center', marginBottom: '1.6rem', lineHeight: 1.5 }}>
            Designed from the ground up for voice control, screen readers, cognitive focus, and high visibility.
          </p>

          <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '1rem' }}>
            
            {/* Pill 1: Voice Commands */}
            <div className="landing-glass-card" style={{ textAlign: 'left', padding: '1.25rem 1rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.45rem' }}>🗣️</div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.3rem' }}>
                Voice Commands
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.45 }}>
                Navigate and reply using hands-free speech.
              </p>
            </div>

            {/* Pill 2: Screen Reader Support */}
            <div className="landing-glass-card" style={{ textAlign: 'left', padding: '1.25rem 1rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.45rem' }}>🔊</div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.3rem' }}>
                Screen Reader
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.45 }}>
                Optimized ARIA voice reader for visually impaired users.
              </p>
            </div>

            {/* Pill 3: High Contrast & Large Fonts */}
            <div className="landing-glass-card" style={{ textAlign: 'left', padding: '1.25rem 1rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.45rem' }}>👁️</div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.3rem' }}>
                High Contrast
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.45 }}>
                Adjustable UI scale and high-contrast modes.
              </p>
            </div>

            {/* Pill 4: Focus Mode */}
            <div className="landing-glass-card" style={{ textAlign: 'left', padding: '1.25rem 1rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.45rem' }}>🎯</div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.3rem' }}>
                Focus Mode
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.45 }}>
                Simplified interface for cognitive accessibility.
              </p>
            </div>

            {/* Pill 5: Barrier Reduction */}
            <div className="landing-glass-card" style={{ textAlign: 'left', padding: '1.25rem 1rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.45rem' }}>🚪</div>
              <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.3rem' }}>
                Barrier Reduction
              </h4>
              <p style={{ fontSize: '0.8rem', color: 'rgba(255, 255, 255, 0.75)', lineHeight: 1.45 }}>
                One app instead of juggling multiple apps.
              </p>
            </div>

          </div>

        </div>

        {/* =========================================================================
            SECTION 3: ⚙️ FEATURES
            ========================================================================= */}
        <div id="features" style={{ width: '100%', maxWidth: 1040, marginTop: '3.2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(34, 197, 94, 0.15)', border: '1px solid rgba(74, 222, 128, 0.4)', padding: '0.35rem 1.1rem', borderRadius: 9999, fontSize: '0.8rem', fontWeight: 800, color: '#4ade80', marginBottom: '0.75rem' }}>
            <span>⚙️ FEATURES</span>
          </div>

          <h2 style={{ fontSize: '2.1rem', fontWeight: 900, color: '#ffffff', marginBottom: '0.4rem', textAlign: 'center', letterSpacing: '-0.02em' }}>
            How Omnibox Works
          </h2>

          <p style={{ fontSize: '0.98rem', color: 'rgba(255, 255, 255, 0.75)', maxWidth: 640, textAlign: 'center', marginBottom: '1.6rem', lineHeight: 1.5 }}>
            7 powerful features built for speed, direct replies, and intelligent cross-app search.
          </p>

          <div style={{ width: '100%', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }}>
            
            {/* Feature 1 */}
            <div className="landing-glass-card animate-float-slow" style={{ textAlign: 'left', padding: '1.6rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>📥</div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
                Unified Inbox
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                WhatsApp, LinkedIn, Email, SMS, OTPs in one single timeline.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="landing-glass-card animate-float-slow" style={{ textAlign: 'left', padding: '1.6rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>⚡</div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
                Smart Prioritization
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                Urgent security codes (like OTPs) automatically pinned at the top.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="landing-glass-card animate-float-slow" style={{ textAlign: 'left', padding: '1.6rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>💬</div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
                Reply Directly
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                Respond instantly without ever opening the original separate app.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="landing-glass-card animate-float-slow" style={{ textAlign: 'left', padding: '1.6rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>🔔</div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
                Custom Notifications
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                Choose precisely which apps trigger sound or screen reader alerts.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="landing-glass-card animate-float-slow" style={{ textAlign: 'left', padding: '1.6rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>🔍</div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
                Cross-App Search
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                Find messages across all platforms instantly with 1 query.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="landing-glass-card animate-float-slow" style={{ textAlign: 'left', padding: '1.6rem' }}>
              <div style={{ fontSize: '1.6rem', marginBottom: '0.6rem' }}>🤖</div>
              <h4 style={{ fontSize: '1.1rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.4rem' }}>
                Message Summarization
              </h4>
              <p style={{ fontSize: '0.88rem', color: 'rgba(255, 255, 255, 0.8)', lineHeight: 1.5 }}>
                AI shortens long emails or busy group chats into 1 bullet.
              </p>
            </div>

            {/* Feature 7 (Full width spanning 3 cols) */}
            <div className="landing-glass-card animate-float-slow" style={{ gridColumn: 'span 3', textAlign: 'left', padding: '1.6rem', display: 'flex', alignItems: 'center', gap: '1.2rem', backgroundColor: 'rgba(10, 32, 18, 0.92)', border: '2px solid rgba(74, 222, 128, 0.45)' }}>
              <div style={{ fontSize: '2.2rem' }}>🌐</div>
              <div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.2rem' }}>
                  Offline Mode Support
                </h4>
                <p style={{ fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.8)' }}>
                  Access recent messages, draft replies, and view cached timelines without an active internet connection.
                </p>
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* FIXED FLOATING BACK TO TOP BUTTON */}
      <button 
        onClick={() => scrollToSection('hero')} 
        className="back-to-top-btn"
        title="Scroll to Top"
      >
        <ArrowUp size={20} />
      </button>

      {/* Footer Security Disclaimer */}
      <footer style={{ width: '100%', padding: '1.5rem', textAlign: 'center', fontSize: '0.78rem', color: 'rgba(255, 255, 255, 0.4)', zIndex: 10 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
          <Lock size={12} /> Protected by 256-Bit E2EE Security • Omnibox v2.0
        </span>
      </footer>

    </div>
  );
};
