import React, { useState } from 'react';
import { Sliders, Plus, Trash2, Check } from 'lucide-react';
import { useMessages } from '../context/MessageContext';
import type { PriorityRule, PriorityLevel } from '../types/message';

export const PriorityEngineModal: React.FC = () => {
  const { priorityRules, updatePriorityRules } = useMessages();

  const [newRuleName, setNewRuleName] = useState('');
  const [newConditionType, setNewConditionType] = useState<PriorityRule['conditionType']>('keyword');
  const [newValue, setNewValue] = useState('');
  const [newPriority, setNewPriority] = useState<PriorityLevel>('critical');

  const handleToggleRule = (id: string) => {
    const updated = priorityRules.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r);
    updatePriorityRules(updated);
  };

  const handleDeleteRule = (id: string) => {
    const updated = priorityRules.filter(r => r.id !== id);
    updatePriorityRules(updated);
  };

  const handleAddRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRuleName.trim() || !newValue.trim()) return;

    const newRule: PriorityRule = {
      id: `rule-${Date.now()}`,
      name: newRuleName,
      conditionType: newConditionType,
      value: newValue,
      assignedPriority: newPriority,
      enabled: true,
    };

    updatePriorityRules([newRule, ...priorityRules]);
    setNewRuleName('');
    setNewValue('');
  };

  return (
    <div className="content-panel">
      <div>
        <h1 style={{ fontSize: '1.4rem', fontWeight: 800 }}>Smart Priority Rules Engine</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Define custom rules to automatically promote OTPs, urgent work emails, and specific sender contacts to the top of your inbox.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {/* Create Rule Form Card */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <Plus size={20} style={{ color: 'var(--primary)' }} />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Create New Priority Rule</h2>
          </div>

          <form onSubmit={handleAddRule} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-subtle)' }}>Rule Name</label>
              <input
                type="text"
                className="search-input"
                style={{ width: '100%', backgroundColor: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.6rem 0.85rem', marginTop: '0.25rem' }}
                placeholder="e.g. VIP Client Email Filter"
                value={newRuleName}
                onChange={e => setNewRuleName(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-subtle)' }}>Condition Type</label>
              <select
                className="pill-btn"
                style={{ width: '100%', borderRadius: 'var(--radius-md)', padding: '0.6rem', marginTop: '0.25rem' }}
                value={newConditionType}
                onChange={e => setNewConditionType(e.target.value as any)}
              >
                <option value="keyword">Contains Keyword (e.g., URGENT, ASAP)</option>
                <option value="sender">Sender Name (e.g., Sarah Jenkins)</option>
                <option value="has_otp">Has OTP Verification Code</option>
                <option value="platform">Platform / Category</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-subtle)' }}>Condition Value</label>
              <input
                type="text"
                className="search-input"
                style={{ width: '100%', backgroundColor: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)', padding: '0.6rem 0.85rem', marginTop: '0.25rem' }}
                placeholder="Comma separated values (e.g., Urgent, Security Alert)"
                value={newValue}
                onChange={e => setNewValue(e.target.value)}
                required
              />
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-subtle)' }}>Assigned Priority</label>
              <select
                className="pill-btn"
                style={{ width: '100%', borderRadius: 'var(--radius-md)', padding: '0.6rem', marginTop: '0.25rem' }}
                value={newPriority}
                onChange={e => setNewPriority(e.target.value as any)}
              >
                <option value="critical">Critical / Urgent (Top of Inbox)</option>
                <option value="high">High Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="low">Low Priority</option>
              </select>
            </div>

            <button type="submit" className="btn-primary" style={{ marginTop: '0.5rem', width: '100%', justifyContent: 'center' }}>
              <Plus size={16} />
              <span>Add Priority Rule</span>
            </button>
          </form>
        </div>

        {/* Existing Rules List */}
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-lg)', padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
            <Sliders size={20} style={{ color: 'var(--high)' }} />
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700 }}>Active Rules ({priorityRules.length})</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {priorityRules.map((rule) => (
              <div
                key={rule.id}
                style={{
                  backgroundColor: 'var(--bg-app)',
                  border: '1px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  padding: '0.85rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  opacity: rule.enabled ? 1 : 0.6
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{rule.name}</span>
                    <span 
                      className="badge" 
                      style={{ 
                        backgroundColor: `var(--${rule.assignedPriority}-bg)`, 
                        color: `var(--${rule.assignedPriority})`,
                        textTransform: 'uppercase' 
                      }}
                    >
                      {rule.assignedPriority}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-subtle)', marginTop: '0.2rem' }}>
                    If {rule.conditionType} matches: "{rule.value}"
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <button
                    onClick={() => handleToggleRule(rule.id)}
                    className={`icon-btn ${rule.enabled ? 'active' : ''}`}
                    title={rule.enabled ? "Disable Rule" : "Enable Rule"}
                  >
                    <Check size={16} />
                  </button>

                  <button
                    onClick={() => handleDeleteRule(rule.id)}
                    className="icon-btn"
                    title="Delete Rule"
                  >
                    <Trash2 size={16} style={{ color: 'var(--critical)' }} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
