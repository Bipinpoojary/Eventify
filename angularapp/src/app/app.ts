import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
// import { LiveChatComponent } from './components/live-chat/live-chat';
// import { NotificationBellComponent } from './components/notification-bell/notification-bell';
// import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard';
import { AuthService } from './service/auth.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Eventify - Online Ticket Booking');
  
  constructor(public authService: AuthService) {}
  
  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }
}
