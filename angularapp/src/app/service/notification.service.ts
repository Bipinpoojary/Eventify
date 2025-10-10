import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor() {}

  // Notification CRUD
  getAllNotifications(): Observable<any[]> {
    // Mock implementation since this API doesn't exist
    return of([]);
  }

  getNotificationById(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id, title: 'Mock Notification', message: 'This is a mock notification' });
  }

  getUserNotifications(userId: number): Observable<any[]> {
    // Mock implementation since this API doesn't exist
    return of([]);
  }

  markNotificationAsRead(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true });
  }

  markAllNotificationsAsRead(userId: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true });
  }

  createNotification(notification: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id: 1, ...notification });
  }

  updateNotification(id: number, notification: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id, ...notification });
  }

  deleteNotification(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true });
  }

  // Notification Settings
  getNotificationSettings(userId: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ email: true, sms: false, push: true });
  }

  updateNotificationSettings(userId: number, settings: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true });
  }

  // Campaign Management
  getAllCampaigns(): Observable<any[]> {
    // Mock implementation since this API doesn't exist
    return of([]);
  }

  getCampaignById(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id, name: 'Mock Campaign', status: 'draft' });
  }

  createCampaign(campaign: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id: 1, ...campaign });
  }

  updateCampaign(id: number, campaign: any): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ id, ...campaign });
  }

  deleteCampaign(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true });
  }

  sendCampaign(id: number): Observable<any> {
    // Mock implementation since this API doesn't exist
    return of({ success: true });
  }

  // Additional methods for user landing component
  getNotificationIcon(type: string): string {
    switch (type) {
      case 'booking': return '🎫';
      case 'event': return '📅';
      case 'payment': return '💳';
      case 'reminder': return '⏰';
      case 'update': return '📢';
      default: return '🔔';
    }
  }

  formatNotificationTime(timestamp: string): string {
    if (!timestamp) return 'Just now';
    
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - notificationTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays}d ago`;
    
    return notificationTime.toLocaleDateString();
  }

  refreshNotifications(): Observable<any> {
    // Mock implementation
    return of({ success: true });
  }
}