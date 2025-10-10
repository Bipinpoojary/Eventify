export interface Notification {
  id?: number;
  userId?: number;
  eventId?: number;
  type: NotificationType;
  title: string;
  message: string;
  data?: any;
  isRead: boolean;
  isSent: boolean;
  priority: NotificationPriority;
  channel: NotificationChannel;
  scheduledAt?: string;
  sentAt?: string;
  readAt?: string;
  expiresAt?: string;
  actionUrl?: string;
  actionText?: string;
  createdAt: string;
  updatedAt: string;
}

export interface NotificationType {
  id?: number;
  name: string;
  category: 'event' | 'payment' | 'booking' | 'system' | 'marketing' | 'reminder';
  template: string;
  isActive: boolean;
  requiresTemplate: boolean;
  defaultPriority: NotificationPriority;
  defaultChannel: NotificationChannel;
}

export interface NotificationPriority {
  id?: number;
  name: 'low' | 'medium' | 'high' | 'urgent';
  level: number;
  color?: string;
  icon?: string;
}

export interface NotificationChannel {
  id?: number;
  name: 'email' | 'sms' | 'push' | 'in_app' | 'webhook';
  isActive: boolean;
  requiresConfiguration: boolean;
  configuration?: any;
}

export interface NotificationTemplate {
  id?: number;
  name: string;
  type: NotificationType;
  subject?: string;
  content: string;
  variables: TemplateVariable[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TemplateVariable {
  name: string;
  type: 'string' | 'number' | 'date' | 'boolean' | 'object';
  required: boolean;
  defaultValue?: any;
  description?: string;
}

export interface NotificationSettings {
  id?: number;
  userId: number;
  emailEnabled: boolean;
  smsEnabled: boolean;
  pushEnabled: boolean;
  inAppEnabled: boolean;
  eventReminders: boolean;
  paymentNotifications: boolean;
  bookingConfirmations: boolean;
  marketingEmails: boolean;
  systemUpdates: boolean;
  quietHours: QuietHours;
  frequency: NotificationFrequency;
}

export interface QuietHours {
  enabled: boolean;
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  timezone: string;
  days: number[]; // 0-6 (Sunday-Saturday)
}

export interface NotificationFrequency {
  immediate: boolean;
  daily: boolean;
  weekly: boolean;
  monthly: boolean;
  digest: boolean;
}

export interface NotificationCampaign {
  id?: number;
  name: string;
  description?: string;
  type: 'promotional' | 'informational' | 'reminder' | 'announcement';
  targetAudience: TargetAudience;
  template: NotificationTemplate;
  scheduledAt?: string;
  status: CampaignStatus;
  sentCount: number;
  deliveredCount: number;
  openedCount: number;
  clickedCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface TargetAudience {
  userIds?: number[];
  eventIds?: number[];
  userSegments?: UserSegment[];
  filters?: AudienceFilter[];
  excludeUserIds?: number[];
}

export interface UserSegment {
  id?: number;
  name: string;
  criteria: SegmentCriteria[];
  userCount: number;
  isActive: boolean;
}

export interface SegmentCriteria {
  field: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'greater_than' | 'less_than' | 'between' | 'in' | 'not_in';
  value: any;
  value2?: any;
}

export interface AudienceFilter {
  field: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'greater_than' | 'less_than' | 'between' | 'in' | 'not_in';
  value: any;
  value2?: any;
}

export interface CampaignStatus {
  id?: number;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'paused' | 'cancelled' | 'failed';
  progress?: number;
  errorMessage?: string;
}

export interface NotificationStats {
  totalSent: number;
  totalDelivered: number;
  totalOpened: number;
  totalClicked: number;
  deliveryRate: number;
  openRate: number;
  clickRate: number;
  bounceRate: number;
  unsubscribeRate: number;
  complaints: number;
  lastUpdated: string;
}

export interface PushNotification {
  id?: number;
  userId: number;
  title: string;
  body: string;
  data?: any;
  icon?: string;
  badge?: number;
  sound?: string;
  actionButtons?: ActionButton[];
  isRead: boolean;
  sentAt?: string;
  readAt?: string;
  expiresAt?: string;
}

export interface ActionButton {
  id: string;
  title: string;
  action: string;
  icon?: string;
}

export interface EmailNotification {
  id?: number;
  userId: number;
  to: string;
  subject: string;
  htmlContent: string;
  textContent?: string;
  attachments?: EmailAttachment[];
  isRead: boolean;
  sentAt?: string;
  readAt?: string;
  bouncedAt?: string;
  complaintAt?: string;
}

export interface EmailAttachment {
  filename: string;
  content: string;
  contentType: string;
  size: number;
}

export interface SMSNotification {
  id?: number;
  userId: number;
  phoneNumber: string;
  message: string;
  isRead: boolean;
  sentAt?: string;
  readAt?: string;
  failedAt?: string;
  failureReason?: string;
}

export interface WebhookNotification {
  id?: number;
  url: string;
  event: string;
  data: any;
  headers?: any;
  status: 'pending' | 'sent' | 'failed' | 'retrying';
  attempts: number;
  maxAttempts: number;
  lastAttemptAt?: string;
  nextAttemptAt?: string;
  responseCode?: number;
  responseBody?: string;
  errorMessage?: string;
}
