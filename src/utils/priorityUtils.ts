import type { OmniboxMessage, PriorityLevel, PriorityRule } from '../types/message';

export function calculateMessagePriority(
  message: Partial<OmniboxMessage>,
  rules: PriorityRule[]
): PriorityLevel {
  if (message.otpCode || message.platform === 'otp') {
    return 'critical';
  }

  const activeRules = rules.filter(r => r.enabled);

  for (const rule of activeRules) {
    if (rule.conditionType === 'has_otp' && message.otpCode) {
      return rule.assignedPriority;
    }

    if (rule.conditionType === 'keyword' && message.content) {
      const keywords = rule.value.split(',').map(k => k.trim().toLowerCase());
      const textToSearch = `${message.subject || ''} ${message.content}`.toLowerCase();
      if (keywords.some(kw => kw && textToSearch.includes(kw))) {
        return rule.assignedPriority;
      }
    }

    if (rule.conditionType === 'sender' && message.senderName) {
      const senders = rule.value.split(',').map(s => s.trim().toLowerCase());
      if (senders.some(s => s && message.senderName?.toLowerCase().includes(s))) {
        return rule.assignedPriority;
      }
    }

    if (rule.conditionType === 'platform' && message.category === rule.value) {
      return rule.assignedPriority;
    }
  }

  if (message.category === 'urgent') return 'critical';
  if (message.category === 'work') return 'high';
  if (message.category === 'personal') return 'medium';
  
  return message.priority || 'low';
}

export function sortMessagesByPriority(messages: OmniboxMessage[]): OmniboxMessage[] {
  const priorityWeight: Record<PriorityLevel, number> = {
    critical: 4,
    high: 3,
    medium: 2,
    low: 1,
  };

  return [...messages].sort((a, b) => {
    // Pinned messages first
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;

    // Then priority weight
    const weightDiff = priorityWeight[b.priority] - priorityWeight[a.priority];
    if (weightDiff !== 0) return weightDiff;

    // Unread before read
    if (!a.isRead && b.isRead) return -1;
    if (a.isRead && !b.isRead) return 1;

    // Timestamp descending (newest first)
    return b.rawTimestamp - a.rawTimestamp;
  });
}
