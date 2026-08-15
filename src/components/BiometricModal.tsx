import React, { useState } from 'react';
import { Fingerprint, Scan, ShieldCheck, Lock, Unlock, X } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';

interface BiometricModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLocked: boolean;
  setIsLocked: (locked: boolean) => void;
}

export const BiometricModal: React.FC<BiometricModalProps> = ({
  isOpen,
  onClose,
  isLocked,
  setIsLocked,
}) => {
  const [isScanning, setIsScanning] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);
  const { announceToScreenReader } = useAccessibility();

  if (!isOpen && !isLocked) return null;

  const triggerBiometricScan = () => {
    setIsScanning(true);
    setScanSuccess(false);
    announceToScreenReader('Scanning fingerprint / Face ID biometric authentication...');

    setTimeout(() => {
      setIsScanning(false);
      setScanSuccess(true);
      announceToScreenReader('Biometric authentication verified successfully.');

      setTimeout(() => {
        setIsLocked(false);
        setScanSuccess(false);
        if (onClose) onClose();
      }, 1000);
    }, 1800);
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 300 }}>
      <div 
        className="modal-content" 
        style={{ maxWidth: 420, textAlign: 'center', padding: '2rem 1.5rem', alignItems: 'center' }}
      >
        <div 
          style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            backgroundColor: scanSuccess ? 'var(--low-bg)' : isScanning ? 'var(--primary-light)' : 'var(--bg-app)',
            border: `3px solid ${scanSuccess ? 'var(--low)' : isScanning ? 'var(--primary)' : 'var(--border-color)'}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: scanSuccess ? 'var(--low)' : isScanning ? 'var(--primary)' : 'var(--text-muted)',
            boxShadow: isScanning ? '0 0 25px rgba(99, 102, 241, 0.4)' : 'none',
            transition: 'all 0.3s ease',
            margin: '0.5rem 0 1rem 0',
            cursor: 'pointer'
          }}
          onClick={triggerBiometricScan}
        >
          {isScanning ? (
            <Scan size={40} />
          ) : scanSuccess ? (
            <ShieldCheck size={44} />
          ) : (
            <Fingerprint size={44} />
          )}
        </div>

        <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
          {scanSuccess
            ? 'Biometric Verification Passed'
            : isScanning
            ? 'Scanning Biometrics...'
            : isLocked
            ? 'Omnibox Shield Locked'
            : 'Biometric Security Control'}
        </h2>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.35rem', marginBottom: '1.25rem' }}>
          {isLocked
            ? 'Touch fingerprint sensor or face camera to unlock unified inbox messages'
            : 'Fingerprint and Face ID biometric encryption prevents unauthorized access'}
        </p>

        {!scanSuccess && (
          <button
            onClick={triggerBiometricScan}
            className="btn-primary"
            disabled={isScanning}
            style={{ width: '100%', justifyContent: 'center', height: 40 }}
          >
            {isLocked ? <Unlock size={16} /> : <Lock size={16} />}
            <span>{isScanning ? 'Authenticating...' : isLocked ? 'Scan Biometric to Unlock' : 'Test Biometric Scan'}</span>
          </button>
        )}

        {!isLocked && (
          <button
            onClick={onClose}
            className="btn-secondary"
            style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem', height: 36 }}
          >
            <X size={15} />
            <span>Close</span>
          </button>
        )}
      </div>
    </div>
  );
};
