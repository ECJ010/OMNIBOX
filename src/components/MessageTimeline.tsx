import React, { useState } from 'react';
import { 
  RotateCcw, 
  CheckCheck, 
  Sparkles, 
  SearchX,
  MessageSquare,
  Mail,
  PhoneCall,
  ShieldCheck,
  Grid,
  Filter,
  Calendar,
  UserCheck,
  LayoutList,
  LayoutGrid,
  Minimize2
} from 'lucide-react';
import { useMessages } from '../context/MessageContext';
import { MessageCard } from './MessageCard';
import type { CardDensity } from './MessageCard';
import type { OmniboxMessage, PlatformType, PriorityLevel } from '../types/message';
import { LinkedinIcon, SlackIcon } from './PlatformIcons';

interface MessageTimelineProps {
  onOpenDetail: (msg: OmniboxMessage) => void;
}

export const MessageTimeline: React.FC<MessageTimelineProps> = ({ onOpenDetail }) => {
  const { 
    filteredMessages, 
    filters, 
    setFilters, 
    resetFilters, 
    simulateIncomingMessage,
    toggleReadStatus,
    integrations
  } = useMessages();

  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [cardDensity, setCardDensity] = useState<CardDensity>('comfortable');

  const setPlatform = (platform: PlatformType | 'all') => {
    setFilters(prev => ({ ...prev, platformFilter: platform }));
  };

  const setPriority = (priority: PriorityLevel | 'all') => {
    setFilters(prev => ({ ...prev, priorityFilter: priority }));
  };

  const markAllRead = () => {
    filteredMessages.forEach(m => {
      if (!m.isRead) toggleReadStatus(m.id);
    });
  };

  const getPillIcon = (id: PlatformType, color?: string) => {
    switch (id) {
      case 'whatsapp': return <MessageSquare size={13} style={{ color: 'var(--color-whatsapp)' }} />;
      case 'otp': return <ShieldCheck size={13} style={{ color: 'var(--color-otp)' }} />;
      case 'gmail': return <Mail size={13} style={{ color: 'var(--color-gmail)' }} />;
      case 'linkedin': return <LinkedinIcon size={13} color="var(--color-linkedin)" />;
      case 'slack': return <SlackIcon size={13} color="var(--color-slack)" />;
      case 'sms': return <PhoneCall size={13} style={{ color: 'var(--color-sms)' }} />;
      default: return <Grid size={13} style={{ color: color || 'var(--primary)' }} />;
    }
  };

  return (
    <div className="content-panel" role="main" aria-label="Unified Messages Feed Timeline">
      <div className="timeline-feed-wrapper">
        {/* Controls & Filter Bar */}
        <div className="filter-bar">
          {/* App Platform Filter Pills */}
          <div className="filter-pills" role="tablist" aria-label="Platform Filter Pills">
            <button
              onClick={() => setPlatform('all')}
              className={`pill-btn ${filters.platformFilter === 'all' ? 'active' : ''}`}
              role="tab"
              aria-selected={filters.platformFilter === 'all'}
            >
              All Apps
            </button>
            
            {integrations.map((app) => (
              <button
                key={app.id}
                onClick={() => setPlatform(app.id)}
                className={`pill-btn ${filters.platformFilter === app.id ? 'active' : ''}`}
                role="tab"
                aria-selected={filters.platformFilter === app.id}
              >
                {getPillIcon(app.id, app.color)}
                <span>{app.name}</span>
              </button>
            ))}
          </div>

          {/* Secondary Controls: View Switcher, Size Density, Filters */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginLeft: 'auto' }}>
            {/* View Mode Toggle: List vs Grid */}
            <div style={{ display: 'flex', backgroundColor: 'var(--bg-app)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-full)', padding: '0.1rem' }}>
              <button
                onClick={() => setViewMode('list')}
                className={`icon-btn ${viewMode === 'list' ? 'active' : ''}`}
                style={{ width: 26, height: 26, minWidth: 26, minHeight: 26, borderRadius: 'var(--radius-full)', border: 'none' }}
                title="Switch to Timeline List View"
                aria-label="List View"
              >
                <LayoutList size={13} />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`icon-btn ${viewMode === 'grid' ? 'active' : ''}`}
                style={{ width: 26, height: 26, minWidth: 26, minHeight: 26, borderRadius: 'var(--radius-full)', border: 'none' }}
                title="Switch to Cards Grid View"
                aria-label="Grid View"
              >
                <LayoutGrid size={13} />
              </button>
            </div>

            {/* Message Box Density Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
              <Minimize2 size={13} style={{ color: 'var(--text-subtle)' }} />
              <select
                className="pill-btn"
                style={{ fontSize: '0.78rem', padding: '0.2rem 0.5rem' }}
                value={cardDensity}
                onChange={(e) => setCardDensity(e.target.value as CardDensity)}
                aria-label="Adjust Message Box Density & Size"
                title="Adjust Card Size / Density"
              >
                <option value="comfortable">Comfortable</option>
                <option value="compact">Compact Size</option>
                <option value="ultra-compact">Ultra-Compact</option>
              </select>
            </div>

            {/* Advanced Multi-Filter Toggle */}
            <button
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className={`pill-btn ${showAdvancedFilters ? 'active' : ''}`}
              title="Toggle advanced filters (Date range, Sender search)"
            >
              <Filter size={13} />
              <span>Filters</span>
            </button>

            {/* Priority Select */}
            <select
              className="pill-btn"
              value={filters.priorityFilter}
              onChange={(e) => setPriority(e.target.value as PriorityLevel | 'all')}
              aria-label="Filter by priority level"
            >
              <option value="all">Priority: All</option>
              <option value="critical">Critical / OTP</option>
              <option value="high">High Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="low">Low Priority</option>
            </select>

            {/* Reset Filters */}
            <button
              onClick={resetFilters}
              className="icon-btn"
              style={{ width: 28, height: 28, minWidth: 28, minHeight: 28 }}
              title="Reset All Filters"
              aria-label="Reset all filters"
            >
              <RotateCcw size={13} />
            </button>

            {/* Mark All Read */}
            <button
              onClick={markAllRead}
              className="icon-btn"
              style={{ width: 28, height: 28, minWidth: 28, minHeight: 28 }}
              title="Mark All Visible as Read"
              aria-label="Mark all visible messages as read"
            >
              <CheckCheck size={13} />
            </button>
          </div>
        </div>

        {/* Expanded Advanced Multi-Filter Panel */}
        {showAdvancedFilters && (
          <div 
            style={{
              backgroundColor: 'var(--bg-card)',
              border: '1px solid var(--border-color)',
              borderRadius: 'var(--radius-md)',
              padding: '0.75rem 1rem',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
              marginTop: '-0.2rem'
            }}
          >
            {/* Sender Filter Input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', flex: 1, minWidth: 200 }}>
              <UserCheck size={15} style={{ color: 'var(--text-subtle)' }} />
              <input
                type="text"
                className="search-input"
                style={{
                  width: '100%',
                  backgroundColor: 'var(--bg-input)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.35rem 0.65rem',
                  fontSize: '0.8rem'
                }}
                placeholder="Filter by Sender name or email..."
                value={filters.senderQuery}
                onChange={e => setFilters(prev => ({ ...prev, senderQuery: e.target.value }))}
              />
            </div>

            {/* Date Range Selector */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Calendar size={15} style={{ color: 'var(--text-subtle)' }} />
              <select
                className="pill-btn"
                style={{ fontSize: '0.8rem' }}
                value={filters.dateRange}
                onChange={e => setFilters(prev => ({ ...prev, dateRange: e.target.value as any }))}
              >
                <option value="all">Date: All Time</option>
                <option value="today">Date: Today (24h)</option>
                <option value="week">Date: Last 7 Days</option>
              </select>
            </div>
          </div>
        )}

        {/* Timeline Feed Container (List or Grid View) */}
        <div className={`timeline-container ${viewMode === 'grid' ? 'grid-view' : ''}`}>
          {filteredMessages.length > 0 ? (
            filteredMessages.map(msg => (
              <MessageCard 
                key={msg.id} 
                message={msg} 
                density={cardDensity}
                onOpenDetail={onOpenDetail} 
              />
            ))
          ) : (
            <div 
              style={{
                padding: '2.5rem 1.5rem',
                textAlign: 'center',
                backgroundColor: 'var(--bg-card)',
                borderRadius: 'var(--radius-lg)',
                border: '1px dashed var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.85rem'
              }}
            >
              <SearchX size={42} style={{ color: 'var(--text-subtle)' }} />
              <div>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>No messages found</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.2rem' }}>
                  Try adjusting your search query, sender filter, or simulate a new incoming message.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.65rem', marginTop: '0.25rem' }}>
                <button onClick={resetFilters} className="btn-secondary">
                  Reset Filters
                </button>
                <button onClick={() => simulateIncomingMessage()} className="btn-primary">
                  <Sparkles size={15} />
                  <span>Simulate Message</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
