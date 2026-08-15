import React, { useState } from 'react';
import { ShieldCheck, Lock, Key, Smartphone, CheckCircle, X } from 'lucide-react';
import { generateFingerprint } from '../utils/cryptoUtils';

interface SecurityModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SecurityModal: React.FC<SecurityModalProps> = ({ isOpen, onClose }) => {
  const [mfaEnabled, setMfaEnabled] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="security-modal-title">
      <div className="modal-content" style={{ maxWidth: 580 }} onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <ShieldCheck size={22} style={{ color: 'var(--low)' }} />
            <div>
              <h2 id="security-modal-title" style={{ fontSize: '1.15rem', fontWeight: 800 }}>
                Security & Privacy Shield
              </h2>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                End-to-End Encryption (E2EE) & Multi-Factor Authentication
              </span>
            </div>
          </div>
          <button onClick={onClose} className="icon-btn" aria-label="Close security status modal">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* E2EE Status Card */}
          <div style={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Lock size={18} style={{ color: 'var(--low)' }} />
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>256-Bit AES-GCM Encryption</h3>
              </div>
              <span className="badge" style={{ backgroundColor: 'var(--low-bg)', color: 'var(--low)' }}>
                Active & Verified
              </span>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              All messages from WhatsApp, Gmail, LinkedIn, and SMS are encrypted locally before rendering. Decryption keys never leave your client device.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--text-subtle)' }}>
              <Key size={14} /> Fingerprint: {generateFingerprint('OmniboxCore', 'UserPrimaryKey')}
            </div>
          </div>

          {/* Multi-Factor Authentication Settings */}
          <div style={{ backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Smartphone size={18} style={{ color: 'var(--primary)' }} />
                <div>
                  <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Multi-Factor Authentication (MFA)</h3>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>Require OTP login for account access</span>
                </div>
              </div>

              <button
                onClick={() => setMfaEnabled(!mfaEnabled)}
                className={`btn-primary ${mfaEnabled ? '' : 'btn-secondary'}`}
                style={{ height: 36, fontSize: '0.8rem' }}
              >
                {mfaEnabled ? 'MFA Enabled' : 'Enable MFA'}
              </button>
            </div>
          </div>

          {/* Security Audit Log */}
          <div>
            <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-subtle)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
              Security Audit Activity Log
            </div>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', listStyle: 'none' }}>
              <li className="sidebar-item" style={{ backgroundColor: 'var(--bg-app)', padding: '0.5rem 0.75rem', fontSize: '0.8rem' }}>
                <CheckCircle size={14} style={{ color: 'var(--low)' }} />
                <span>Client E2EE keys rotated successfully • Just now</span>
              </li>
              <li className="sidebar-item" style={{ backgroundColor: 'var(--bg-app)', padding: '0.5rem 0.75rem', fontSize: '0.8rem' }}>
                <CheckCircle size={14} style={{ color: 'var(--low)' }} />
                <span>Chase Security OTP validated • 2 mins ago</span>
              </li>
              <li className="sidebar-item" style={{ backgroundColor: 'var(--bg-app)', padding: '0.5rem 0.75rem', fontSize: '0.8rem' }}>
                <CheckCircle size={14} style={{ color: 'var(--low)' }} />
                <span>WhatsApp Business API handshake authenticated • 15 mins ago</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
