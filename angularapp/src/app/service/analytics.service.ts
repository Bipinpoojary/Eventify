import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {

  constructor() {}

  // Event Analytics
  getEventAnalytics(eventId: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ views: 0, bookings: 0, revenue: 0 });
  }

  // User Analytics
  getUserAnalytics(userId: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ totalBookings: 0, totalSpent: 0, favoriteCategories: [] });
  }

  // Revenue Analytics
  getRevenueAnalytics(): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ totalRevenue: 0, monthlyRevenue: 0, topEvents: [] });
  }

  // Dashboard Metrics
  getDashboardMetrics(): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ 
      totalEvents: 0, 
      totalUsers: 0, 
      totalRevenue: 0, 
      activeBookings: 0 
    });
  }

  // Report Generation
  generateReport(request: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ reportId: 'mock-report-123', status: 'completed' });
  }

  getReportById(id: string): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id, status: 'completed', downloadUrl: '#' });
  }

  // Additional methods for user landing component
  startRealTimeUpdates(): void {
    // Mock implementation - no real-time updates for now
    console.log('Real-time updates started (mock)');
  }

  formatNumber(value: number): string {
    if (value >= 1000000) {
      return (value / 1000000).toFixed(1) + 'M';
    } else if (value >= 1000) {
      return (value / 1000).toFixed(1) + 'K';
    }
    return value.toString();
  }

  formatPercentage(value: number): string {
    return (value * 100).toFixed(1) + '%';
  }
}