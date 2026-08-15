import React from 'react';
import { 
  Inbox, 
  ShieldAlert, 
  Briefcase, 
  User, 
  Tag, 
  Grid, 
  Sliders, 
  Accessibility, 
  Lock,
  MessageSquare,
  Mail,
  PhoneCall,
  ShieldCheck,
  Plus,
  CheckSquare,
  Eye,
  PanelLeftClose,
  Settings
} from 'lucide-react';
import { useMessages } from '../context/MessageContext';
import { useAccessibility } from '../context/AccessibilityContext';
import type { PlatformType } from '../types/message';
import { LinkedinIcon, SlackIcon } from './PlatformIcons';

export type ActiveTab = 
  | 'timeline' 
  | 'urgent' 
  | 'work' 
  | 'personal' 
  | 'promotional' 
  | 'integrations' 
  | 'priority' 
  | 'productivity'
  | 'accessibility'
  | 'security';

interface SidebarProps {
  isOpen: boolean;
  onToggleSidebar: () => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenAddAppModal: () => void;
  onOpenSettingsModal: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onToggleSidebar, 
  activeTab, 
  setActiveTab, 
  onOpenAddAppModal,
  onOpenSettingsModal
}) => {
  const { 
    unreadCount, 
    urgentMessagesCount, 
    filters, 
    setFilters,
    integrations,
    tasks 
  } = useMessages();

  const { settings, toggleCognitiveMode } = useAccessibility();

  const handleTabClick = (tab: ActiveTab) => {
    setActiveTab(tab);
    if (tab === 'timeline') {
      setFilters(prev => ({ ...prev, platformFilter: 'all', categoryFilter: 'all', onlyUrgent: false }));
    } else if (tab === 'urgent') {
      setFilters(prev => ({ ...prev, onlyUrgent: true, categoryFilter: 'all', platformFilter: 'all' }));
    } else if (tab === 'work') {
      setFilters(prev => ({ ...prev, categoryFilter: 'work', onlyUrgent: false, platformFilter: 'all' }));
    } else if (tab === 'personal') {
      setFilters(prev => ({ ...prev, categoryFilter: 'personal', onlyUrgent: false, platformFilter: 'all' }));
    } else if (tab === 'promotional') {
      setFilters(prev => ({ ...prev, categoryFilter: 'promotional', onlyUrgent: false, platformFilter: 'all' }));
    }
  };

  const selectPlatformFilter = (platform: PlatformType) => {
    setActiveTab('timeline');
    setFilters(prev => ({ ...prev, platformFilter: platform, categoryFilter: 'all', onlyUrgent: false }));
  };

  const getSidebarAppIcon = (id: PlatformType, color?: string) => {
    switch (id) {
      case 'whatsapp': return <MessageSquare size={16} style={{ color: 'var(--color-whatsapp)' }} />;
      case 'otp': return <ShieldCheck size={16} style={{ color: 'var(--color-otp)' }} />;
      case 'gmail': return <Mail size={16} style={{ color: 'var(--color-gmail)' }} />;
      case 'linkedin': return <LinkedinIcon size={16} color="var(--color-linkedin)" />;
      case 'slack': return <SlackIcon size={16} color="var(--color-slack)" />;
      case 'sms': return <PhoneCall size={16} style={{ color: 'var(--color-sms)' }} />;
      default: return <Grid size={16} style={{ color: color || 'var(--primary)' }} />;
    }
  };

  return (
    <aside className={`sidebar ${!isOpen ? 'collapsed' : ''}`} aria-label="Main Navigation Sidebar">
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: '0.2rem', marginBottom: '0.35rem' }}>
          <h2 className="sidebar-section-title" style={{ margin: 0 }}>Views & Inboxes</h2>
          <button 
            onClick={onToggleSidebar}
            className="icon-btn"
            style={{ width: 24, height: 24, minWidth: 24, minHeight: 24 }}
            title="Collapse sidebar"
            aria-label="Collapse sidebar"
          >
            <PanelLeftClose size={13} />
          </button>
        </div>

        <ul className="sidebar-nav-list" role="menu">
          <li>
            <button
              onClick={() => handleTabClick('timeline')}
              className={`sidebar-item ${activeTab === 'timeline' && filters.platformFilter === 'all' ? 'active' : ''}`}
              role="menuitem"
              aria-label={`All Messages timeline. ${unreadCount} unread`}
            >
              <Inbox size={18} aria-hidden="true" />
              <span>Unified Timeline</span>
              {unreadCount > 0 && <span className="badge">{unreadCount}</span>}
            </button>
          </li>

          <li>
            <button
              onClick={() => handleTabClick('urgent')}
              className={`sidebar-item ${activeTab === 'urgent' ? 'active' : ''}`}
              role="menuitem"
              aria-label={`Urgent and OTP messages. ${urgentMessagesCount} urgent items`}
            >
              <ShieldAlert size={18} style={{ color: 'var(--critical)' }} aria-hidden="true" />
              <span>Urgent & OTPs</span>
              {urgentMessagesCount > 0 && (
                <span className="badge critical">{urgentMessagesCount}</span>
              )}
            </button>
          </li>

          <li>
            <button
              onClick={() => handleTabClick('work')}
              className={`sidebar-item ${activeTab === 'work' ? 'active' : ''}`}
              role="menuitem"
            >
              <Briefcase size={18} aria-hidden="true" />
              <span>Work & Projects</span>
            </button>
          </li>

          <li>
            <button
              onClick={() => handleTabClick('personal')}
              className={`sidebar-item ${activeTab === 'personal' ? 'active' : ''}`}
              role="menuitem"
            >
              <User size={18} aria-hidden="true" />
              <span>Personal Chats</span>
            </button>
          </li>

          <li>
            <button
              onClick={() => handleTabClick('promotional')}
              className={`sidebar-item ${activeTab === 'promotional' ? 'active' : ''}`}
              role="menuitem"
            >
              <Tag size={18} aria-hidden="true" />
              <span>Promotional</span>
            </button>
          </li>
        </ul>
      </div>

      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: '0.4rem' }}>
          <h2 className="sidebar-section-title">Connected Apps</h2>
          <button
            onClick={onOpenAddAppModal}
            style={{ fontSize: '0.7rem', color: 'var(--primary)', fontWeight: 800, cursor: 'pointer', paddingBottom: '0.35rem' }}
            title="Add a new app to Omnibox"
          >
            + ADD
          </button>
        </div>

        <ul className="sidebar-nav-list" role="menu">
          {integrations.slice(0, 6).map(app => (
            <li key={app.id}>
              <button
                onClick={() => selectPlatformFilter(app.id)}
                className={`sidebar-item ${filters.platformFilter === app.id ? 'active' : ''}`}
                role="menuitem"
              >
                {getSidebarAppIcon(app.id, app.color)}
                <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {app.name}
                </span>
                {app.unreadCount > 0 && <span className="badge">{app.unreadCount}</span>}
              </button>
            </li>
          ))}

          <li>
            <button
              onClick={onOpenAddAppModal}
              className="sidebar-item"
              style={{ color: 'var(--primary)', border: '1px dashed var(--primary-light)', marginTop: '0.2rem' }}
              role="menuitem"
            >
              <Plus size={16} />
              <span>Add Custom App</span>
            </button>
          </li>
        </ul>
      </div>

      <div style={{ marginTop: 'auto' }}>
        <h2 className="sidebar-section-title">System & Tools</h2>
        <ul className="sidebar-nav-list" role="menu">
          <li>
            <button
              onClick={onOpenSettingsModal}
              className="sidebar-item"
              style={{ color: 'var(--primary)' }}
              role="menuitem"
            >
              <Settings size={18} aria-hidden="true" />
              <span>Core Settings ⚙️</span>
            </button>
          </li>

          <li>
            <button
              onClick={() => handleTabClick('productivity')}
              className={`sidebar-item ${activeTab === 'productivity' ? 'active' : ''}`}
              role="menuitem"
            >
              <CheckSquare size={18} style={{ color: 'var(--high)' }} aria-hidden="true" />
              <span>Tasks & Calendar</span>
              {tasks.length > 0 && <span className="badge">{tasks.length}</span>}
            </button>
          </li>

          <li>
            <button
              onClick={() => handleTabClick('integrations')}
              className={`sidebar-item ${activeTab === 'integrations' ? 'active' : ''}`}
              role="menuitem"
            >
              <Grid size={18} aria-hidden="true" />
              <span>Integration Hub</span>
            </button>
          </li>

          <li>
            <button
              onClick={() => handleTabClick('priority')}
              className={`sidebar-item ${activeTab === 'priority' ? 'active' : ''}`}
              role="menuitem"
            >
              <Sliders size={18} aria-hidden="true" />
              <span>Priority Rules</span>
            </button>
          </li>

          <li>
            <button
              onClick={() => handleTabClick('accessibility')}
              className={`sidebar-item ${activeTab === 'accessibility' ? 'active' : ''}`}
              role="menuitem"
            >
              <Accessibility size={18} aria-hidden="true" />
              <span>Accessibility</span>
            </button>
          </li>

          <li>
            <button
              onClick={toggleCognitiveMode}
              className={`sidebar-item ${settings.simplifiedCognitiveMode ? 'active' : ''}`}
              role="menuitem"
            >
              <Eye size={18} style={{ color: settings.simplifiedCognitiveMode ? '#ffffff' : 'var(--primary)' }} aria-hidden="true" />
              <span>Focus Mode {settings.simplifiedCognitiveMode ? '(ON)' : ''}</span>
            </button>
          </li>

          <li>
            <button
              onClick={() => handleTabClick('security')}
              className={`sidebar-item ${activeTab === 'security' ? 'active' : ''}`}
              role="menuitem"
            >
              <Lock size={18} aria-hidden="true" />
              <span>Security & E2EE</span>
            </button>
          </li>
        </ul>
      </div>
    </aside>
  );
};
