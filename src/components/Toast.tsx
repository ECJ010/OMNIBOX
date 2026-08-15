import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useMessages } from '../context/MessageContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useMessages();

  if (!toastMessage) return null;

  return (
    <div 
      className="toast-container" 
      role="status" 
      aria-live="polite"
      style={{
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: 'rgba(8, 26, 15, 0.95)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        border: '1px solid rgba(74, 222, 128, 0.55)',
        borderRadius: 9999,
        padding: '0.6rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        gap: '0.65rem',
        color: '#ffffff',
        fontSize: '0.85rem',
        fontWeight: 600,
        boxShadow: '0 12px 35px rgba(0, 0, 0, 0.8), 0 0 25px rgba(34, 197, 94, 0.35)',
        zIndex: 9999,
        animation: 'toastSlideUp 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        whiteSpace: 'nowrap',
        pointerEvents: 'none'
      }}
    >
      <CheckCircle2 size={18} style={{ color: '#4ade80', flexShrink: 0 }} />
      <span style={{ letterSpacing: '0.01em' }}>{toastMessage}</span>
    </div>
  );
};
