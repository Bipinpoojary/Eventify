export interface TicketScanner {
  id?: number;
  name: string;
  deviceId: string;
  location?: string;
  isActive: boolean;
  lastSeen?: string;
  permissions: ScannerPermission[];
  createdBy: number;
  createdAt: string;
  updatedAt: string;
}

export interface ScannerPermission {
  id?: number;
  scannerId: number;
  eventId?: number;
  venueId?: number;
  permission: 'scan' | 'validate' | 'refund' | 'transfer' | 'admin';
  grantedAt: string;
  grantedBy: number;
  expiresAt?: string;
}

export interface ScanSession {
  id?: number;
  scannerId: number;
  eventId: number;
  venueId?: number;
  startedAt: string;
  endedAt?: string;
  totalScans: number;
  validScans: number;
  invalidScans: number;
  duplicateScans: number;
  status: 'active' | 'paused' | 'ended' | 'cancelled';
  notes?: string;
}

export interface TicketScan {
  id?: number;
  ticketId: number;
  scannerId: number;
  sessionId?: number;
  eventId: number;
  venueId?: number;
  scannedAt: string;
  status: ScanStatus;
  location?: string;
  deviceInfo?: DeviceInfo;
  notes?: string;
  previousScans?: number;
  isValid: boolean;
  validationErrors?: ValidationError[];
  metadata?: ScanMetadata;
}

export interface ScanStatus {
  id?: number;
  status: 'valid' | 'invalid' | 'already_used' | 'expired' | 'not_found' | 'cancelled' | 'refunded';
  description: string;
  color?: string;
  icon?: string;
}

export interface DeviceInfo {
  deviceId: string;
  deviceName?: string;
  os?: string;
  osVersion?: string;
  appVersion?: string;
  batteryLevel?: number;
  networkType?: string;
  location?: GeoLocation;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
  accuracy?: number;
  altitude?: number;
  timestamp: string;
}

export interface ValidationError {
  code: string;
  message: string;
  field?: string;
  severity: 'error' | 'warning' | 'info';
}

export interface ScanMetadata {
  [key: string]: any;
  scanMethod?: 'qr' | 'barcode' | 'nfc' | 'manual';
  scanDuration?: number;
  retryCount?: number;
  networkLatency?: number;
  offlineMode?: boolean;
  syncPending?: boolean;
}

export interface ScanReport {
  id?: number;
  eventId: number;
  venueId?: number;
  scannerId?: number;
  sessionId?: number;
  reportType: 'summary' | 'detailed' | 'export';
  generatedAt: string;
  generatedBy: number;
  data: ScanReportData;
  format: 'json' | 'csv' | 'pdf' | 'excel';
  downloadUrl?: string;
  expiresAt?: string;
}

export interface ScanReportData {
  totalScans: number;
  validScans: number;
  invalidScans: number;
  duplicateScans: number;
  expiredScans: number;
  cancelledScans: number;
  refundedScans: number;
  notFoundScans: number;
  scanRate: number;
  averageScanTime: number;
  peakScanTime: string;
  hourlyBreakdown: HourlyScanData[];
  scannerBreakdown: ScannerScanData[];
  errorBreakdown: ErrorScanData[];
  timeline: ScanTimelineData[];
}

export interface HourlyScanData {
  hour: number;
  scans: number;
  validScans: number;
  invalidScans: number;
  peakTime: boolean;
}

export interface ScannerScanData {
  scannerId: number;
  scannerName: string;
  scans: number;
  validScans: number;
  invalidScans: number;
  averageScanTime: number;
  uptime: number;
}

export interface ErrorScanData {
  errorCode: string;
  errorMessage: string;
  count: number;
  percentage: number;
  firstOccurrence: string;
  lastOccurrence: string;
}

export interface ScanTimelineData {
  timestamp: string;
  scans: number;
  validScans: number;
  invalidScans: number;
  cumulativeScans: number;
}

export interface ScanAlert {
  id?: number;
  eventId: number;
  scannerId?: number;
  type: 'high_volume' | 'error_rate' | 'device_offline' | 'duplicate_scans' | 'suspicious_activity';
  severity: 'low' | 'medium' | 'high' | 'critical';
  title: string;
  message: string;
  data?: any;
  isRead: boolean;
  isResolved: boolean;
  createdAt: string;
  resolvedAt?: string;
  resolvedBy?: number;
}

export interface ScanConfiguration {
  id?: number;
  eventId: number;
  venueId?: number;
  allowDuplicates: boolean;
  requireLocation: boolean;
  locationRadius?: number;
  offlineMode: boolean;
  syncInterval: number;
  validationRules: ValidationRule[];
  notifications: ScanNotificationSettings;
  createdAt: string;
  updatedAt: string;
}

export interface ValidationRule {
  id?: number;
  name: string;
  type: 'time' | 'location' | 'device' | 'user' | 'custom';
  condition: string;
  action: 'allow' | 'deny' | 'warn';
  message: string;
  isActive: boolean;
  priority: number;
}

export interface ScanNotificationSettings {
  emailAlerts: boolean;
  smsAlerts: boolean;
  pushAlerts: boolean;
  alertThresholds: AlertThreshold[];
  recipients: NotificationRecipient[];
}

export interface AlertThreshold {
  metric: string;
  operator: 'greater_than' | 'less_than' | 'equals' | 'not_equals';
  value: number;
  duration?: number;
}

export interface NotificationRecipient {
  userId: number;
  email: string;
  phone?: string;
  roles: string[];
}

export interface ScanAnalytics {
  eventId: number;
  totalScans: number;
  uniqueScans: number;
  scanRate: number;
  averageScanTime: number;
  peakScanTime: string;
  deviceBreakdown: DeviceScanBreakdown;
  locationBreakdown: LocationScanBreakdown[];
  errorRate: number;
  duplicateRate: number;
  lastUpdated: string;
}

export interface DeviceScanBreakdown {
  mobile: number;
  tablet: number;
  desktop: number;
  other: number;
}

export interface LocationScanBreakdown {
  location: string;
  scans: number;
  validScans: number;
  invalidScans: number;
  percentage: number;
}

export interface ScanExport {
  id?: number;
  eventId: number;
  format: 'csv' | 'excel' | 'pdf';
  filters: ScanExportFilter;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  fileSize?: number;
  downloadUrl?: string;
  expiresAt?: string;
  createdAt: string;
  completedAt?: string;
}

export interface ScanExportFilter {
  startDate?: string;
  endDate?: string;
  scannerIds?: number[];
  statuses?: string[];
  includeMetadata?: boolean;
  includeErrors?: boolean;
}
