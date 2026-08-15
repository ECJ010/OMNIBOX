import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { 
  OmniboxMessage, 
  AppIntegration, 
  PriorityRule, 
  FilterState, 
  PlatformType, 
  CategoryType,
  TaskItem 
} from '../types/message';
import { INITIAL_MESSAGES, INITIAL_INTEGRATIONS, INITIAL_PRIORITY_RULES } from '../data/mockData';
import { calculateMessagePriority, sortMessagesByPriority } from '../utils/priorityUtils';

interface MessageContextType {
  messages: OmniboxMessage[];
  integrations: AppIntegration[];
  priorityRules: PriorityRule[];
  tasks: TaskItem[];
  filters: FilterState;
  selectedMessage: OmniboxMessage | null;
  setSelectedMessage: (msg: OmniboxMessage | null) => void;
  filteredMessages: OmniboxMessage[];
  urgentMessagesCount: number;
  unreadCount: number;
  
  // Actions
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  resetFilters: () => void;
  toggleReadStatus: (id: string) => void;
  togglePinStatus: (id: string) => void;
  toggleStarStatus: (id: string) => void;
  archiveMessage: (id: string) => void;
  deleteMessage: (id: string) => void;
  snoozeMessage: (id: string, durationMinutes: number) => void;
  replyToMessage: (id: string, replyText: string) => void;
  copyOTPCode: (otp: string) => void;
  translateMessageToggle: (id: string) => void;
  createTaskFromMessage: (message: OmniboxMessage) => void;
  addTaskManually: (task: Omit<TaskItem, 'id' | 'completed' | 'sourceMessageId'>) => void;
  toggleTaskCompleted: (taskId: string) => void;
  deleteTask: (taskId: string) => void;
  syncMeetingToCalendar: (messageId: string) => void;
  exportMessagesToCloud: (format: 'json' | 'markdown') => void;
  simulateIncomingMessage: (platform?: PlatformType, category?: CategoryType) => OmniboxMessage;
  toggleIntegration: (id: PlatformType) => void;
  addAppIntegration: (app: Partial<AppIntegration> & { name: string; category: string }) => void;
  deleteAppIntegration: (id: PlatformType) => void;
  updatePriorityRules: (newRules: PriorityRule[]) => void;
  toastMessage: string | null;
  setToastMessage: (toast: string | null) => void;
}

const DEFAULT_FILTERS: FilterState = {
  searchQuery: '',
  senderQuery: '',
  platformFilter: 'all',
  categoryFilter: 'all',
  priorityFilter: 'all',
  dateRange: 'all',
  onlyUnread: false,
  onlyPinned: false,
  onlyUrgent: false,
};

const SHORT_NAMES: Record<string, string> = {
  whatsapp: 'WhatsApp',
  linkedin: 'LinkedIn',
  gmail: 'Gmail',
  slack: 'Slack',
  sms: 'SMS',
  outlook: 'Outlook',
  teams: 'Teams',
  otp: 'OTP Security',
};

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export const MessageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<OmniboxMessage[]>(() => {
    const saved = localStorage.getItem('omnibox_messages');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_MESSAGES;
  });

  const [integrations, setIntegrations] = useState<AppIntegration[]>(() => {
    const saved = localStorage.getItem('omnibox_integrations');
    if (saved) {
      try { 
        const parsed: AppIntegration[] = JSON.parse(saved);
        return parsed.map(item => ({
          ...item,
          name: SHORT_NAMES[item.id] || item.name
        }));
      } catch (e) { /* fallback */ }
    }
    return INITIAL_INTEGRATIONS;
  });

  const [priorityRules, setPriorityRules] = useState<PriorityRule[]>(() => {
    const saved = localStorage.getItem('omnibox_priority_rules');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return INITIAL_PRIORITY_RULES;
  });

  const [tasks, setTasks] = useState<TaskItem[]>(() => {
    const saved = localStorage.getItem('omnibox_tasks');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* fallback */ }
    }
    return [
      {
        id: 'task-01',
        title: 'Review accessibility contrast tokens with Sarah',
        senderName: 'Sarah Jenkins',
        platform: 'whatsapp',
        sourceMessageId: 'msg-wa-01',
        completed: false,
        dueDate: 'Today 4:00 PM',
        priority: 'high',
      },
      {
        id: 'task-02',
        title: 'Sign off Q3 Product Specs architecture',
        senderName: 'Alex Rivera',
        platform: 'gmail',
        sourceMessageId: 'msg-gmail-01',
        completed: false,
        dueDate: 'Today 5:00 PM',
        priority: 'critical',
      }
    ];
  });

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [selectedMessage, setSelectedMessage] = useState<OmniboxMessage | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persistence
  useEffect(() => {
    localStorage.setItem('omnibox_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('omnibox_integrations', JSON.stringify(integrations));
  }, [integrations]);

  useEffect(() => {
    localStorage.setItem('omnibox_priority_rules', JSON.stringify(priorityRules));
  }, [priorityRules]);

  useEffect(() => {
    localStorage.setItem('omnibox_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const resetFilters = () => setFilters(DEFAULT_FILTERS);

  const toggleReadStatus = (id: string) => {
    setMessages(prev =>
      prev.map(m => (m.id === id ? { ...m, isRead: !m.isRead } : m))
    );
  };

  const togglePinStatus = (id: string) => {
    setMessages(prev =>
      prev.map(m => (m.id === id ? { ...m, isPinned: !m.isPinned } : m))
    );
  };

  const toggleStarStatus = (id: string) => {
    setMessages(prev =>
      prev.map(m => (m.id === id ? { ...m, isStarred: !m.isStarred } : m))
    );
  };

  const archiveMessage = (id: string) => {
    setMessages(prev => prev.map(m => (m.id === id ? { ...m, isArchived: true } : m)));
    showToast('Message archived successfully.');
  };

  const deleteMessage = (id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
    if (selectedMessage?.id === id) setSelectedMessage(null);
    showToast('Message deleted.');
  };

  const snoozeMessage = (id: string, durationMinutes: number) => {
    const until = Date.now() + durationMinutes * 60 * 1000;
    setMessages(prev =>
      prev.map(m => (m.id === id ? { ...m, snoozedUntil: until } : m))
    );
    showToast(`Message snoozed for ${durationMinutes} minutes.`);
  };

  const translateMessageToggle = (id: string) => {
    setMessages(prev =>
      prev.map(m => {
        if (m.id === id) {
          const nextTranslatedState = !m.isTranslated;
          return {
            ...m,
            isTranslated: nextTranslatedState,
          };
        }
        return m;
      })
    );
    showToast('Translation mode toggled.');
  };

  const createTaskFromMessage = (msg: OmniboxMessage) => {
    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      title: msg.subject ? `${msg.subject}` : `Task from ${msg.senderName}: ${msg.content.slice(0, 45)}...`,
      senderName: msg.senderName,
      platform: msg.platform,
      sourceMessageId: msg.id,
      completed: false,
      dueDate: msg.meetingInvite?.time ? `${msg.meetingInvite.date} ${msg.meetingInvite.time}` : 'Tomorrow',
      priority: msg.priority,
    };

    setTasks(prev => [newTask, ...prev]);
    showToast(`Created task from ${msg.senderName}'s message!`);
  };

  const addTaskManually = (taskData: Omit<TaskItem, 'id' | 'completed' | 'sourceMessageId'>) => {
    const newTask: TaskItem = {
      id: `task-${Date.now()}`,
      title: taskData.title,
      senderName: taskData.senderName || 'User',
      platform: taskData.platform || 'tasks',
      sourceMessageId: '',
      completed: false,
      dueDate: taskData.dueDate || 'Today',
      priority: taskData.priority || 'medium',
    };

    setTasks(prev => [newTask, ...prev]);
    showToast(`Task "${taskData.title}" added to To-Do List!`);
  };

  const toggleTaskCompleted = (taskId: string) => {
    setTasks(prev =>
      prev.map(t => (t.id === taskId ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (taskId: string) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    showToast('Task removed.');
  };

  const syncMeetingToCalendar = (messageId: string) => {
    setMessages(prev =>
      prev.map(m => {
        if (m.id === messageId && m.meetingInvite) {
          return {
            ...m,
            meetingInvite: {
              ...m.meetingInvite,
              syncedToCalendar: true,
            },
          };
        }
        return m;
      })
    );
    showToast('Event synced to Google Calendar / iCal!');
  };

  const exportMessagesToCloud = (format: 'json' | 'markdown') => {
    let content = '';
    let filename = '';

    if (format === 'json') {
      content = JSON.stringify(messages, null, 2);
      filename = `omnibox-backup-${Date.now()}.json`;
    } else {
      content = `# Omnibox Cloud Export - ${new Date().toLocaleDateString()}\n\n` +
        messages.map(m => `### [${m.platform.toUpperCase()}] ${m.senderName} (${m.timestamp})\n${m.subject ? '**Subject:** ' + m.subject + '\n' : ''}${m.content}\n`).join('\n---\n\n');
      filename = `omnibox-export-${Date.now()}.md`;
    }

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`Exported ${messages.length} messages to ${filename}`);
  };

  const replyToMessage = (id: string, replyText: string) => {
    if (!replyText.trim()) return;

    const newReply = {
      id: `r-${Date.now()}`,
      sender: 'You',
      content: replyText,
      timestamp: 'Just now',
      isUser: true,
    };

    setMessages(prev =>
      prev.map(m => {
        if (m.id === id) {
          const updatedReplies = [...(m.replies || []), newReply];
          return { ...m, replies: updatedReplies, isRead: true };
        }
        return m;
      })
    );

    if (selectedMessage && selectedMessage.id === id) {
      setSelectedMessage(prev =>
        prev
          ? {
              ...prev,
              replies: [...(prev.replies || []), newReply],
              isRead: true,
            }
          : null
      );
    }

    showToast('Reply sent via unified connection!');
  };

  const copyOTPCode = (otp: string) => {
    navigator.clipboard.writeText(otp);
    showToast(`OTP Code ${otp} copied to clipboard!`);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const toggleIntegration = (id: PlatformType) => {
    setIntegrations(prev =>
      prev.map(item => {
        if (item.id === id) {
          const nextState = !item.connected;
          return {
            ...item,
            connected: nextState,
            status: nextState ? 'active' : 'disconnected',
            lastSynced: nextState ? 'Just now' : item.lastSynced,
          };
        }
        return item;
      })
    );
    showToast(`Platform connection updated.`);
  };

  const addAppIntegration = (appData: Partial<AppIntegration> & { name: string; category: string }) => {
    const slug = appData.id || appData.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    
    if (integrations.some(i => i.id === slug)) {
      showToast(`App "${appData.name}" is already added.`);
      return;
    }

    const newApp: AppIntegration = {
      id: slug,
      name: appData.name,
      iconName: appData.iconName || 'Grid',
      connected: true,
      status: 'active',
      lastSynced: 'Just now',
      unreadCount: 0,
      category: appData.category,
      color: appData.color || '#6366f1',
      apiKey: appData.apiKey || '',
      webhookUrl: appData.webhookUrl || '',
      isCustom: true,
      customAlerts: {
        soundEnabled: true,
        vibrationEnabled: true,
        priorityOnly: false,
      },
    };

    setIntegrations(prev => [newApp, ...prev]);
    showToast(`Successfully added ${newApp.name} to Omnibox!`);
  };

  const deleteAppIntegration = (id: PlatformType) => {
    setIntegrations(prev => prev.filter(item => item.id !== id));
    showToast(`App removed from Omnibox.`);
  };

  const updatePriorityRules = (newRules: PriorityRule[]) => {
    setPriorityRules(newRules);
    setMessages(prev =>
      prev.map(msg => ({
        ...msg,
        priority: calculateMessagePriority(msg, newRules),
      }))
    );
    showToast('Priority rules updated and applied to timeline.');
  };

  const simulateIncomingMessage = (
    platform?: PlatformType,
    category?: CategoryType
  ): OmniboxMessage => {
    const connectedApps = integrations.filter(i => i.connected);
    const availablePlatforms = connectedApps.map(a => a.id);

    const selectedPlatform: PlatformType =
      platform || (availablePlatforms.length > 0 
        ? availablePlatforms[Math.floor(Math.random() * availablePlatforms.length)] 
        : 'gmail');

    const appMeta = integrations.find(i => i.id === selectedPlatform);
    const platformDisplayName = appMeta ? appMeta.name : selectedPlatform.toUpperCase();

    const nowTime = Date.now();
    let newMsg: OmniboxMessage;

    if (selectedPlatform === 'otp') {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      newMsg = {
        id: `sim-${nowTime}`,
        platform: 'otp',
        senderName: 'SecurID Authentication',
        senderContact: '90022',
        content: `Your login OTP is ${code}. Valid for 5 mins. Do not disclose to anyone.`,
        timestamp: 'Just now',
        rawTimestamp: nowTime,
        category: 'urgent',
        priority: 'critical',
        isRead: false,
        isPinned: true,
        isArchived: false,
        isStarred: true,
        otpCode: code,
        expiresIn: '5 mins',
        encrypted: true,
        labels: ['OTP', 'Urgent', 'Auth'],
      };
    } else if (selectedPlatform === 'whatsapp') {
      newMsg = {
        id: `sim-${nowTime}`,
        platform: 'whatsapp',
        senderName: 'Elena Rostova',
        senderContact: '+1 (555) 782-9901',
        content: 'Hola! Nos vemos hoy a las 3:00 PM para la demostración de accesibilidad.',
        originalLanguage: 'Spanish',
        translatedContent: 'Hello! See you today at 3:00 PM for the accessibility demonstration.',
        isTranslated: true,
        timestamp: 'Just now',
        rawTimestamp: nowTime,
        category: category || 'personal',
        priority: 'high',
        isRead: false,
        isPinned: false,
        isArchived: false,
        isStarred: false,
        encrypted: true,
        meetingInvite: {
          title: 'Accessibility Demo',
          date: 'Today',
          time: '3:00 PM',
          syncedToCalendar: false,
        },
        labels: ['WhatsApp', 'Meeting'],
      };
    } else if (selectedPlatform === 'gmail') {
      newMsg = {
        id: `sim-${nowTime}`,
        platform: 'gmail',
        senderName: 'Enterprise Client Services',
        senderContact: 'support@enterprise-partner.org',
        subject: 'ACTION REQUIRED: Contract Renewal & API Token Verification',
        content: 'Please verify your API endpoints for the Omnibox integration before the midnight deployment window.',
        timestamp: 'Just now',
        rawTimestamp: nowTime,
        category: category || 'work',
        priority: 'critical',
        isRead: false,
        isPinned: false,
        isArchived: false,
        isStarred: false,
        encrypted: true,
        labels: ['Gmail', 'Contract'],
      };
    } else {
      newMsg = {
        id: `sim-${nowTime}`,
        platform: selectedPlatform,
        senderName: `${platformDisplayName} Alert`,
        senderContact: `bot@${selectedPlatform}.io`,
        content: `New incoming message dispatched via custom ${platformDisplayName} unified bridge!`,
        timestamp: 'Just now',
        rawTimestamp: nowTime,
        category: category || 'work',
        priority: 'medium',
        isRead: false,
        isPinned: false,
        isArchived: false,
        isStarred: false,
        encrypted: true,
        labels: [selectedPlatform],
      };
    }

    newMsg.priority = calculateMessagePriority(newMsg, priorityRules);

    setMessages(prev => [newMsg, ...prev]);
    showToast(`New incoming message on ${platformDisplayName}!`);
    return newMsg;
  };

  const filteredMessages = useMemo(() => {
    const activeTime = Date.now();

    return sortMessagesByPriority(
      messages.filter(msg => {
        if (msg.isArchived) return false;
        if (msg.snoozedUntil && msg.snoozedUntil > activeTime) return false;
        if (filters.platformFilter !== 'all' && msg.platform !== filters.platformFilter) return false;
        if (filters.categoryFilter !== 'all' && msg.category !== filters.categoryFilter) return false;
        if (filters.priorityFilter !== 'all' && msg.priority !== filters.priorityFilter) return false;
        if (filters.onlyUnread && msg.isRead) return false;
        if (filters.onlyPinned && !msg.isPinned) return false;
        if (filters.onlyUrgent && msg.priority !== 'critical' && msg.category !== 'urgent') return false;

        // Date Range Filter
        if (filters.dateRange === 'today') {
          if (activeTime - msg.rawTimestamp > 24 * 60 * 60 * 1000) return false;
        } else if (filters.dateRange === 'week') {
          if (activeTime - msg.rawTimestamp > 7 * 24 * 60 * 60 * 1000) return false;
        }

        // Sender Query
        if (filters.senderQuery.trim()) {
          const sq = filters.senderQuery.toLowerCase();
          if (!msg.senderName.toLowerCase().includes(sq) && !(msg.senderContact && msg.senderContact.toLowerCase().includes(sq))) {
            return false;
          }
        }

        // Keyword Search Query
        if (filters.searchQuery.trim()) {
          const q = filters.searchQuery.toLowerCase();
          const matchSender = msg.senderName.toLowerCase().includes(q);
          const matchContent = msg.content.toLowerCase().includes(q);
          const matchTranslated = msg.translatedContent?.toLowerCase().includes(q) || false;
          const matchSubject = msg.subject?.toLowerCase().includes(q) || false;
          const matchPlatform = msg.platform.toLowerCase().includes(q);
          const matchOtp = msg.otpCode?.includes(q) || false;
          if (!matchSender && !matchContent && !matchTranslated && !matchSubject && !matchPlatform && !matchOtp) {
            return false;
          }
        }

        return true;
      })
    );
  }, [messages, filters]);

  const urgentMessagesCount = useMemo(() => {
    return messages.filter(
      m => !m.isArchived && (m.priority === 'critical' || m.category === 'urgent') && !m.isRead
    ).length;
  }, [messages]);

  const unreadCount = useMemo(() => {
    return messages.filter(m => !m.isArchived && !m.isRead).length;
  }, [messages]);

  return (
    <MessageContext.Provider
      value={{
        messages,
        integrations,
        priorityRules,
        tasks,
        filters,
        selectedMessage,
        setSelectedMessage,
        filteredMessages,
        urgentMessagesCount,
        unreadCount,
        setFilters,
        resetFilters,
        toggleReadStatus,
        togglePinStatus,
        toggleStarStatus,
        archiveMessage,
        deleteMessage,
        snoozeMessage,
        replyToMessage,
        copyOTPCode,
        translateMessageToggle,
        createTaskFromMessage,
        addTaskManually,
        toggleTaskCompleted,
        deleteTask,
        syncMeetingToCalendar,
        exportMessagesToCloud,
        simulateIncomingMessage,
        toggleIntegration,
        addAppIntegration,
        deleteAppIntegration,
        updatePriorityRules,
        toastMessage,
        setToastMessage,
      }}
    >
      {children}
    </MessageContext.Provider>
  );
};

export const useMessages = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error('useMessages must be used within a MessageProvider');
  }
  return context;
};
