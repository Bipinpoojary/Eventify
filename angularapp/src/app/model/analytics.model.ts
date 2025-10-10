export interface Analytics {
  id?: number;
  eventId?: number;
  userId?: number;
  type: AnalyticsType;
  data: any;
  timestamp: string;
  sessionId?: string;
  ipAddress?: string;
  userAgent?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export interface AnalyticsType {
  id?: number;
  name: string;
  category: 'event' | 'user' | 'payment' | 'ticket' | 'venue' | 'system';
  description?: string;
  isActive: boolean;
}

export interface EventAnalytics {
  eventId: number;
  totalViews: number;
  uniqueViews: number;
  totalBookings: number;
  conversionRate: number;
  revenue: number;
  averageTicketPrice: number;
  topTrafficSources: TrafficSource[];
  dailyStats: DailyStats[];
  hourlyStats: HourlyStats[];
  deviceBreakdown: DeviceBreakdown;
  locationBreakdown: LocationBreakdown[];
  socialMediaStats: SocialMediaStats;
  refundRate: number;
  customerSatisfaction: number;
  lastUpdated: string;
}

export interface TrafficSource {
  source: string;
  visits: number;
  conversions: number;
  conversionRate: number;
  revenue: number;
}

export interface DailyStats {
  date: string;
  views: number;
  bookings: number;
  revenue: number;
  refunds: number;
}

export interface HourlyStats {
  hour: number;
  views: number;
  bookings: number;
  revenue: number;
}

export interface DeviceBreakdown {
  desktop: number;
  mobile: number;
  tablet: number;
}

export interface LocationBreakdown {
  city: string;
  state: string;
  country: string;
  visits: number;
  bookings: number;
  revenue: number;
}

export interface SocialMediaStats {
  facebook: SocialPlatformStats;
  twitter: SocialPlatformStats;
  instagram: SocialPlatformStats;
  linkedin: SocialPlatformStats;
  youtube: SocialPlatformStats;
}

export interface SocialPlatformStats {
  shares: number;
  likes: number;
  comments: number;
  clicks: number;
  reach: number;
}

export interface UserAnalytics {
  userId: number;
  totalEvents: number;
  totalBookings: number;
  totalSpent: number;
  averageOrderValue: number;
  favoriteCategories: string[];
  lastActivity: string;
  registrationDate: string;
  lifetimeValue: number;
  churnRisk: 'low' | 'medium' | 'high';
  engagementScore: number;
}

export interface RevenueAnalytics {
  totalRevenue: number;
  monthlyRevenue: MonthlyRevenue[];
  revenueByEvent: EventRevenue[];
  revenueByCategory: CategoryRevenue[];
  refundAmount: number;
  netRevenue: number;
  averageOrderValue: number;
  topPerformingEvents: TopEvent[];
  revenueGrowth: number;
  lastUpdated: string;
}

export interface MonthlyRevenue {
  month: string;
  year: number;
  revenue: number;
  bookings: number;
  growth: number;
}

export interface EventRevenue {
  eventId: number;
  eventName: string;
  revenue: number;
  bookings: number;
  averageTicketPrice: number;
  profitMargin: number;
}

export interface CategoryRevenue {
  category: string;
  revenue: number;
  bookings: number;
  averageTicketPrice: number;
  growth: number;
}

export interface TopEvent {
  eventId: number;
  eventName: string;
  revenue: number;
  bookings: number;
  conversionRate: number;
  rank: number;
}

export interface DashboardMetrics {
  totalEvents: number;
  totalBookings: number;
  totalRevenue: number;
  totalUsers: number;
  activeEvents: number;
  conversionRate: number;
  averageOrderValue: number;
  refundRate: number;
  customerSatisfaction: number;
  monthlyGrowth: number;
  topEvents: TopEvent[];
  recentActivity: RecentActivity[];
  alerts: Alert[];
}

export interface RecentActivity {
  id: number;
  type: 'booking' | 'payment' | 'refund' | 'event_created' | 'user_registered';
  description: string;
  timestamp: string;
  userId?: number;
  eventId?: number;
  amount?: number;
}

export interface Alert {
  id: number;
  type: 'warning' | 'error' | 'info' | 'success';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionRequired: boolean;
  actionUrl?: string;
}

export interface ReportRequest {
  type: 'event' | 'user' | 'revenue' | 'custom';
  eventId?: number;
  userId?: number;
  startDate: string;
  endDate: string;
  groupBy?: 'day' | 'week' | 'month' | 'year';
  metrics: string[];
  filters?: ReportFilter[];
  format: 'json' | 'csv' | 'pdf' | 'excel';
}

export interface ReportFilter {
  field: string;
  operator: 'equals' | 'not_equals' | 'contains' | 'not_contains' | 'greater_than' | 'less_than' | 'between';
  value: any;
  value2?: any;
}

export interface Report {
  id: number;
  name: string;
  type: string;
  data: any;
  generatedAt: string;
  generatedBy: number;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  downloadUrl?: string;
  expiresAt?: string;
}
