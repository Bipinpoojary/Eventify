import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NotificationService } from '../../service/notification.service';
import { Notification } from '../../model/notification.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-notification-bell',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notification-bell.html',
  styleUrls: ['./notification-bell.css']
})
export class NotificationBellComponent implements OnInit, OnDestroy {
  isOpen = false;
  notifications: Notification[] = [];
  unreadCount = 0;
  private subscriptions: Subscription[] = [];

  constructor(
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Subscribe to notifications
    this.subscriptions.push(
      this.notificationService.notifications$.subscribe(notifications => {
        this.notifications = notifications;
      })
    );

    // Subscribe to unread count
    this.subscriptions.push(
      this.notificationService.unreadCount$.subscribe(count => {
        this.unreadCount = count;
      })
    );

    // Start real-time notifications
    this.notificationService.startRealTimeNotifications();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  toggleNotifications(): void {
    this.isOpen = !this.isOpen;
    if (this.isOpen) {
      // Mark all as read when opening
      this.notifications.forEach(notification => {
        if (!notification.isRead && notification.id) {
          this.notificationService.markAsRead(notification.id);
        }
      });
    }
  }

  markAsRead(notification: Notification): void {
    if (notification.id) {
      this.notificationService.markAsRead(notification.id);
    }
  }

  removeNotification(notification: Notification): void {
    if (notification.id) {
      this.notificationService.removeNotification(notification.id);
    }
  }

  handleNotificationAction(notification: Notification): void {
    if (notification.actionUrl) {
      this.router.navigate([notification.actionUrl]);
      this.isOpen = false;
    }
  }

  clearAll(): void {
    this.notificationService.clearAll();
  }

  formatTime(timestamp: string): string {
    const now = new Date();
    const diff = now.getTime() - new Date(timestamp).getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  }

  getNotificationIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'success': '✅',
      'info': 'ℹ️',
      'warning': '⚠️',
      'error': '❌'
    };
    return icons[type] || '📢';
  }

  getNotificationClass(type: string): string {
    return `notification-${type}`;
  }
}
