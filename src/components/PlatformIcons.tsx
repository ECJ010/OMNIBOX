import React from 'react';

export const LinkedinIcon: React.FC<{ size?: number; color?: string }> = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export const SlackIcon: React.FC<{ size?: number; color?: string }> = ({ size = 18, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="13" y="2" width="3" height="8" rx="1.5"></rect>
    <path d="M19 6h-8"></path>
    <rect x="2" y="13" width="8" height="3" rx="1.5"></rect>
    <path d="M6 19v-8"></path>
    <rect x="8" y="14" width="3" height="8" rx="1.5"></rect>
    <path d="M5 18h8"></path>
    <rect x="14" y="8" width="8" height="3" rx="1.5"></rect>
    <path d="M18 5v8"></path>
  </svg>
);
