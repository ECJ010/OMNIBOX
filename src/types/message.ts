export type PlatformType = 
  | 'whatsapp'
  | 'linkedin'
  | 'gmail'
  | 'outlook'
  | 'sms'
  | 'otp'
  | 'slack'
  | 'teams'
  | (string & {});

export type CategoryType = 'urgent' | 'work' | 'personal' | 'promotional';

export type PriorityLevel = 'critical' | 'high' | 'medium' | 'low';

export interface MessageReply {
  id: string;
  sender: string;
  content: string;
  timestamp: string;
  isUser: boolean;
}

export interface MeetingInvite {
  title: string;
  date: string;
  time: string;
  location?: string;
  syncedToCalendar: boolean;
}

export interface OmniboxMessage {
  id: string;
  platform: PlatformType;
  senderName: string;
  senderAvatar?: string;
  senderContact?: string;
  subject?: string;
  content: string;
  originalLanguage?: string;
  translatedContent?: string;
  isTranslated?: boolean;
  timestamp: string;
  rawTimestamp: number;
  category: CategoryType;
  priority: PriorityLevel;
  isRead: boolean;
  isPinned: boolean;
  isArchived: boolean;
  isStarred: boolean;
  snoozedUntil?: number | null; // Epoch timestamp
  otpCode?: string;
  expiresIn?: string;
  encrypted: boolean;
  meetingInvite?: MeetingInvite;
  replies?: MessageReply[];
  actionsTaken?: string[];
  labels?: string[];
  unreadCount?: number;
}

export interface TaskItem {
  id: string;
  title: string;
  senderName: string;
  platform: PlatformType;
  sourceMessageId: string;
  completed: boolean;
  dueDate: string;
  priority: PriorityLevel;
}

export interface AppIntegration {
  id: PlatformType;
  name: string;
  iconName: string;
  connected: boolean;
  status: 'active' | 'syncing' | 'disconnected' | 'error';
  lastSynced: string;
  unreadCount: number;
  category: string;
  color?: string;
  apiKey?: string;
  webhookUrl?: string;
  customAlerts: {
    soundEnabled: boolean;
    vibrationEnabled: boolean;
    priorityOnly: boolean;
  };
  isCustom?: boolean;
}

export interface PriorityRule {
  id: string;
  name: string;
  conditionType: 'platform' | 'keyword' | 'sender' | 'has_otp';
  value: string;
  assignedPriority: PriorityLevel;
  enabled: boolean;
}

export interface UserAccessibilitySettings {
  highContrast: boolean;
  theme: 'dark' | 'light' | 'oled-high-contrast' | 'light-high-contrast';
  fontSize: 'normal' | 'large' | 'xlarge';
  simplifiedCognitiveMode: boolean;
  screenReaderVoiceEnabled: boolean;
  voiceSpeed: number; // 0.8 to 1.5
  largeTouchTargets: boolean;
  reduceMotion: boolean;
  soundAlertsEnabled: boolean;
  vibrationAlertsEnabled: boolean;
  autoTranslateIncoming: boolean;
  targetLanguage: string;
}

export interface FilterState {
  searchQuery: string;
  senderQuery: string;
  platformFilter: PlatformType | 'all';
  categoryFilter: CategoryType | 'all';
  priorityFilter: PriorityLevel | 'all';
  dateRange: 'all' | 'today' | 'week' | 'month';
  onlyUnread: boolean;
  onlyPinned: boolean;
  onlyUrgent: boolean;
}
