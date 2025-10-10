import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { AnalyticsService } from '../../service/analytics.service';
import { NotificationService } from '../../service/notification.service';
import { PaymentService } from '../../service/payment.service';
import { ScanningService } from '../../service/scanning.service';
import { DashboardMetrics, EventAnalytics, RevenueAnalytics } from '../../model/analytics.model';
import { Event } from '../../model/event.model';
import { Booking } from '../../model/booking.model';
import { Payment } from '../../model/payment.model';
import { TicketScanner, ScanAnalytics } from '../../model/scanning.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboardComponent implements OnInit, OnDestroy {
  // Hytix-like enhanced dashboard data
  dashboardMetrics: DashboardMetrics | null = null;
  eventAnalytics: EventAnalytics[] = [];
  revenueAnalytics: RevenueAnalytics | null = null;
  scanAnalytics: ScanAnalytics[] = [];
  activeScanners: TicketScanner[] = [];
  
  // Real-time data
  realTimeStats = {
    totalEvents: 0,
    totalBookings: 0,
    totalRevenue: 0,
    activeUsers: 0,
    conversionRate: 0,
    averageOrderValue: 0,
    refundRate: 0,
    customerSatisfaction: 0,
    monthlyGrowth: 0
  };

  // Chart data
  revenueChartData: any[] = [];
  bookingChartData: any[] = [];
  eventPerformanceData: any[] = [];
  scanData: any[] = [];

  // Filters and controls
  selectedTimeRange = '30d';
  selectedEventType = 'all';
  selectedVenue = 'all';
  showRealTimeData = true;
  autoRefresh = true;
  refreshInterval: any;

  // Loading states
  loading = true;
  loadingMetrics = false;
  loadingAnalytics = false;

  // Subscriptions
  private subscriptions: Subscription[] = [];

  // Legacy stats for backward compatibility
  get stats() {
    return {
      totalEvents: this.realTimeStats.totalEvents,
      totalBookings: this.realTimeStats.totalBookings,
      totalRevenue: this.realTimeStats.totalRevenue,
      activeUsers: this.realTimeStats.activeUsers
    };
  }

  recentBookings = [
    {
      id: 'BK001',
      eventName: 'Dandiya Night 2025',
      customerName: 'John Doe',
      amount: 299,
      status: 'Confirmed',
      date: '2025-09-21'
    },
    {
      id: 'BK002',
      eventName: 'Garba Fusion',
      customerName: 'Jane Smith',
      amount: 350,
      status: 'Pending',
      date: '2025-09-20'
    },
    {
      id: 'BK003',
      eventName: 'Electronic Dandiya',
      customerName: 'Mike Johnson',
      amount: 450,
      status: 'Confirmed',
      date: '2025-09-19'
    }
  ];

  upcomingEvents = [
    {
      id: 1,
      title: 'Dandiya Night Special',
      date: '2025-09-25',
      venue: 'Sunburn Union',
      bookings: 234,
      capacity: 500
    },
    {
      id: 2,
      title: 'Garba Fusion Night',
      date: '2025-09-28',
      venue: 'Club Inferno',
      bookings: 156,
      capacity: 300
    },
    {
      id: 3,
      title: 'Traditional Dandiya',
      date: '2025-09-30',
      venue: 'Gujarati Samaj',
      bookings: 89,
      capacity: 200
    }
  ];

  constructor(
    private router: Router,
    private apiService: ApiService,
    private analyticsService: AnalyticsService,
    private notificationService: NotificationService,
    private paymentService: PaymentService,
    private scanningService: ScanningService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
    this.setupRealTimeUpdates();
    this.startAutoRefresh();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }

  loadDashboardData(): void {
    this.loading = true;
    
    // Load dashboard metrics
    this.loadDashboardMetrics();
    
    // Load analytics data
    this.loadAnalyticsData();
    
    // Load scanner data
    this.loadScannerData();
    
    this.loading = false;
  }

  loadDashboardMetrics(): void {
    this.loadingMetrics = true;
    
    this.subscriptions.push(
      this.analyticsService.getDashboardMetrics().subscribe({
        next: (metrics) => {
          this.dashboardMetrics = metrics;
          this.realTimeStats = {
            totalEvents: metrics.totalEvents,
            totalBookings: metrics.totalBookings,
            totalRevenue: metrics.totalRevenue,
            activeUsers: metrics.totalUsers,
            conversionRate: metrics.conversionRate,
            averageOrderValue: metrics.averageOrderValue,
            refundRate: metrics.refundRate,
            customerSatisfaction: metrics.customerSatisfaction,
            monthlyGrowth: metrics.monthlyGrowth
          };
          this.loadingMetrics = false;
        },
        error: (error) => {
          console.error('Error loading dashboard metrics:', error);
          this.loadingMetrics = false;
          // Use mock data as fallback
          this.loadMockDashboardData();
        }
      })
    );
  }

  loadAnalyticsData(): void {
    this.loadingAnalytics = true;
    
    // Load revenue analytics
    this.subscriptions.push(
      this.analyticsService.getRevenueAnalytics().subscribe({
        next: (revenue) => {
          this.revenueAnalytics = revenue;
          this.prepareRevenueChartData(revenue);
          this.loadingAnalytics = false;
        },
        error: (error) => {
          console.error('Error loading revenue analytics:', error);
          this.loadingAnalytics = false;
        }
      })
    );
  }

  loadScannerData(): void {
    this.subscriptions.push(
      this.scanningService.getAllScanners().subscribe({
        next: (scanners) => {
          this.activeScanners = scanners.filter(scanner => scanner.isActive);
        },
        error: (error) => {
          console.error('Error loading scanner data:', error);
        }
      })
    );
  }

  loadMockDashboardData(): void {
    this.dashboardMetrics = {
      totalEvents: 150,
      totalBookings: 5000,
      totalRevenue: 2500000,
      totalUsers: 1200,
      activeEvents: 25,
      conversionRate: 12.5,
      averageOrderValue: 500,
      refundRate: 2.1,
      customerSatisfaction: 4.8,
      monthlyGrowth: 15.2,
      topEvents: [],
      recentActivity: [],
      alerts: []
    };
    
    this.realTimeStats = {
      totalEvents: 150,
      totalBookings: 5000,
      totalRevenue: 2500000,
      activeUsers: 1200,
      conversionRate: 12.5,
      averageOrderValue: 500,
      refundRate: 2.1,
      customerSatisfaction: 4.8,
      monthlyGrowth: 15.2
    };
  }

  setupRealTimeUpdates(): void {
    // Subscribe to real-time analytics updates
    this.subscriptions.push(
      this.analyticsService.getDashboardMetrics().subscribe((metrics: any) => {
        if (metrics) {
          this.dashboardMetrics = metrics;
          this.updateRealTimeStats(metrics);
        }
      })
    );
  }

  startAutoRefresh(): void {
    if (this.autoRefresh) {
      this.refreshInterval = setInterval(() => {
        this.refreshDashboardData();
      }, 30000); // Refresh every 30 seconds
    }
  }

  refreshDashboardData(): void {
    this.analyticsService.getDashboardMetrics().subscribe((metrics: any) => {
      this.dashboardMetrics = metrics;
      this.updateRealTimeStats(metrics);
    });
  }

  updateRealTimeStats(metrics: DashboardMetrics): void {
    this.realTimeStats = {
      totalEvents: metrics.totalEvents,
      totalBookings: metrics.totalBookings,
      totalRevenue: metrics.totalRevenue,
      activeUsers: metrics.totalUsers,
      conversionRate: metrics.conversionRate,
      averageOrderValue: metrics.averageOrderValue,
      refundRate: metrics.refundRate,
      customerSatisfaction: metrics.customerSatisfaction,
      monthlyGrowth: metrics.monthlyGrowth
    };
  }

  prepareRevenueChartData(revenue: RevenueAnalytics): void {
    this.revenueChartData = revenue.monthlyRevenue.map(month => ({
      month: month.month,
      revenue: month.revenue,
      growth: month.growth
    }));
  }

  // Filter methods
  onTimeRangeChange(): void {
    this.loadDashboardData();
  }

  onEventTypeChange(): void {
    this.loadAnalyticsData();
  }

  onVenueChange(): void {
    this.loadAnalyticsData();
  }

  toggleRealTimeData(): void {
    this.showRealTimeData = !this.showRealTimeData;
    if (this.showRealTimeData) {
      this.startAutoRefresh();
    } else {
      if (this.refreshInterval) {
        clearInterval(this.refreshInterval);
      }
    }
  }

  toggleAutoRefresh(): void {
    this.autoRefresh = !this.autoRefresh;
    if (this.autoRefresh) {
      this.startAutoRefresh();
    } else {
      if (this.refreshInterval) {
        clearInterval(this.refreshInterval);
      }
    }
  }

  navigateToManageEvents(): void {
    this.router.navigate(['/admin/events']);
  }

  navigateToManageBookings(): void {
    this.router.navigate(['/admin/bookings']);
  }

  navigateToManageUsers(): void {
    this.router.navigate(['/admin/users']);
  }

  navigateToManagePayments(): void {
    this.router.navigate(['/admin/payments']);
  }

  navigateToManageVenues(): void {
    this.router.navigate(['/admin/venues']);
  }

  logout(): void {
    // In a real app, this would clear auth tokens
    this.router.navigate(['/admin/login']);
  }

  goToUserSite(): void {
    this.router.navigate(['/user']);
  }


  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'status-confirmed';
      case 'pending':
        return 'status-pending';
      case 'cancelled':
        return 'status-cancelled';
      default:
        return 'status-default';
    }
  }

  getBookingPercentage(bookings: number, capacity: number): number {
    return Math.round((bookings / capacity) * 100);
  }

  // Enhanced utility methods
  formatCurrency(amount: number): string {
    return this.paymentService.formatCurrency(amount);
  }

  formatNumber(value: number): string {
    return this.analyticsService.formatNumber(value);
  }

  formatPercentage(value: number): string {
    return this.analyticsService.formatPercentage(value);
  }

  // Export functionality
  exportDashboardData(): void {
    const data = {
      metrics: this.dashboardMetrics,
      revenue: this.revenueAnalytics,
      timestamp: new Date().toISOString()
    };
    
    this.exportToJSON(data, 'dashboard-data.json');
  }

  exportRevenueReport(): void {
    if (this.revenueChartData.length > 0) {
      this.exportToCSV(this.revenueChartData, 'revenue-report.csv');
    }
  }

  // Scanner management
  getActiveScannerCount(): number {
    return this.activeScanners.length;
  }

  getScannerStatus(scanner: TicketScanner): string {
    if (!scanner.lastSeen) return 'offline';
    
    const lastSeen = new Date(scanner.lastSeen);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - lastSeen.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 5) return 'online';
    if (diffInMinutes < 30) return 'idle';
    return 'offline';
  }

  getScannerStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'online': '#4CAF50',
      'idle': '#FF9800',
      'offline': '#F44336'
    };
    return colors[status] || '#9E9E9E';
  }

  // Real-time indicators
  getGrowthIndicator(growth: number): string {
    if (growth > 0) return '↗️';
    if (growth < 0) return '↘️';
    return '→';
  }

  getGrowthColor(growth: number): string {
    if (growth > 0) return '#4CAF50';
    if (growth < 0) return '#F44336';
    return '#9E9E9E';
  }

  // Chart data preparation
  prepareBookingChartData(): void {
    // Mock data for demonstration
    this.bookingChartData = [
      { day: 'Mon', bookings: 45 },
      { day: 'Tue', bookings: 52 },
      { day: 'Wed', bookings: 38 },
      { day: 'Thu', bookings: 61 },
      { day: 'Fri', bookings: 78 },
      { day: 'Sat', bookings: 95 },
      { day: 'Sun', bookings: 88 }
    ];
  }

  prepareEventPerformanceData(): void {
    // Mock data for demonstration
    this.eventPerformanceData = [
      { event: 'Dandiya Night', revenue: 125000, bookings: 250, conversion: 15.2 },
      { event: 'Electronic Fest', revenue: 89000, bookings: 180, conversion: 12.8 },
      { event: 'Comedy Night', revenue: 67000, bookings: 150, conversion: 18.5 },
      { event: 'Bollywood Night', revenue: 156000, bookings: 320, conversion: 14.3 }
    ];
  }

  // Alert management
  getAlertCount(): number {
    return this.dashboardMetrics?.alerts?.length || 0;
  }

  getCriticalAlertCount(): number {
    return this.dashboardMetrics?.alerts?.filter(alert => alert.type === 'error').length || 0;
  }

  // Performance metrics
  getPerformanceScore(): number {
    if (!this.dashboardMetrics) return 0;
    
    const metrics = this.dashboardMetrics;
    const conversionScore = Math.min(metrics.conversionRate * 2, 100);
    const satisfactionScore = metrics.customerSatisfaction * 20;
    const growthScore = Math.min(Math.max(metrics.monthlyGrowth * 2, 0), 100);
    
    return Math.round((conversionScore + satisfactionScore + growthScore) / 3);
  }

  getPerformanceColor(score: number): string {
    if (score >= 80) return '#4CAF50';
    if (score >= 60) return '#FF9800';
    return '#F44336';
  }

  // Quick actions
  createNewEvent(): void {
    this.router.navigate(['/admin/events'], { queryParams: { action: 'create' } });
  }

  viewAllBookings(): void {
    this.router.navigate(['/admin/bookings']);
  }

  // Export methods
  exportToJSON(data: any, filename: string): void {
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  exportToCSV(data: any[], filename: string): void {
    if (!data || data.length === 0) return;
    
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row => headers.map(header => `"${row[header] || ''}"`).join(','))
    ].join('\n');
    
    const dataBlob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  viewAllPayments(): void {
    this.router.navigate(['/admin/payments']);
  }

  manageScanners(): void {
    // Navigate to scanner management page
    console.log('Navigate to scanner management');
  }

  // Data refresh
  manualRefresh(): void {
    this.loading = true;
    this.loadDashboardData();
  }
}