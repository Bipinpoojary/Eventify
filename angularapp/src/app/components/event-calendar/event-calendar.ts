import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { Event as EventModel } from '../../model/event.model';

interface CalendarEvent {
  id: number;
  title: string;
  date: Date;
  time: string;
  venue: string;
  category: string;
  price: number;
  image: string;
  status: 'upcoming' | 'live' | 'ended';
}

@Component({
  selector: 'app-event-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event-calendar.html',
  styleUrls: ['./event-calendar.css']
})
export class EventCalendarComponent implements OnInit {
  @Input() userId?: number;
  
  currentDate = new Date();
  selectedDate = new Date();
  events: CalendarEvent[] = [];
  filteredEvents: CalendarEvent[] = [];
  
  // Calendar state
  currentMonth = this.currentDate.getMonth();
  currentYear = this.currentDate.getFullYear();
  viewMode: 'month' | 'week' | 'day' = 'month';
  viewModes: ('month' | 'week' | 'day')[] = ['month', 'week', 'day'];
  
  // Filter options
  selectedCategory = 'all';
  selectedStatus = 'all';
  searchQuery = '';

  categories = ['All', 'Music', 'Dance', 'Cultural', 'Festival', 'Sports', 'Comedy', 'Theater'];
  statuses = ['All', 'Upcoming', 'Live', 'Ended'];

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    // Calendar only - no events loading needed
    this.events = this.generateSampleEvents();
    this.filteredEvents = this.events;
  }

  private mapEventsToCalendar(events: EventModel[]): CalendarEvent[] {
    return events.map(event => ({
      id: event.id!,
      title: event.title,
      date: new Date(event.startTime || new Date()),
      time: this.formatTime(event.startTime),
      venue: event.venue?.name || 'TBD',
      category: event.category || 'Event',
      price: 299, // This would come from ticket pricing
      image: event.bannerUrl || 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=300&h=200&fit=crop',
      status: this.getEventStatus(event.startTime, event.endTime)
    }));
  }

  private generateSampleEvents(): CalendarEvent[] {
    const today = new Date();
    const events: CalendarEvent[] = [];
    
    for (let i = 0; i < 20; i++) {
      const date = new Date(today);
      date.setDate(date.getDate() + Math.floor(Math.random() * 30) - 15);
      
      events.push({
        id: i + 1,
        title: `Sample Event ${i + 1}`,
        date: date,
        time: this.formatTime(date.toISOString()),
        venue: `Venue ${i + 1}`,
        category: this.categories[Math.floor(Math.random() * (this.categories.length - 1)) + 1],
        price: Math.floor(Math.random() * 500) + 100,
        image: 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=300&h=200&fit=crop',
        status: this.getEventStatus(date.toISOString(), new Date(date.getTime() + 3 * 60 * 60 * 1000).toISOString())
      });
    }
    
    return events.sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  private getEventStatus(startTime?: string, endTime?: string): 'upcoming' | 'live' | 'ended' {
    const now = new Date();
    const start = startTime ? new Date(startTime) : now;
    const end = endTime ? new Date(endTime) : new Date(start.getTime() + 3 * 60 * 60 * 1000);
    
    if (now < start) return 'upcoming';
    if (now >= start && now <= end) return 'live';
    return 'ended';
  }

  private formatTime(dateTime?: string): string {
    if (!dateTime) return 'TBD';
    return new Date(dateTime).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  // Calendar navigation
  previousMonth(): void {
    if (this.currentMonth === 0) {
      this.currentMonth = 11;
      this.currentYear--;
    } else {
      this.currentMonth--;
    }
    this.updateSelectedDate();
  }

  nextMonth(): void {
    if (this.currentMonth === 11) {
      this.currentMonth = 0;
      this.currentYear++;
    } else {
      this.currentMonth++;
    }
    this.updateSelectedDate();
  }

  goToToday(): void {
    this.currentDate = new Date();
    this.currentMonth = this.currentDate.getMonth();
    this.currentYear = this.currentDate.getFullYear();
    this.selectedDate = new Date();
    this.filterEvents();
  }

  private updateSelectedDate(): void {
    this.selectedDate = new Date(this.currentYear, this.currentMonth, 1);
    this.filterEvents();
  }

  // Date selection
  selectDate(date: Date): void {
    this.selectedDate = new Date(date);
    this.filterEvents();
  }

  isToday(date: Date): boolean {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  }

  isSelected(date: Date): boolean {
    return this.selectedDate.toDateString() === date.toDateString();
  }

  hasEvents(date: Date): boolean {
    return this.events.some(event => 
      event.date.toDateString() === date.toDateString()
    );
  }

  // Calendar generation
  getCalendarDays(): Date[] {
    const firstDay = new Date(this.currentYear, this.currentMonth, 1);
    const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days: Date[] = [];
    const current = new Date(startDate);
    
    for (let i = 0; i < 42; i++) {
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    
    return days;
  }

  getMonthName(): string {
    return new Date(this.currentYear, this.currentMonth).toLocaleDateString('en-US', { month: 'long' });
  }

  // Event filtering
  filterEvents(): void {
    let filtered = [...this.events];

    // Filter by selected date
    if (this.viewMode === 'day') {
      filtered = filtered.filter(event => 
        event.date.toDateString() === this.selectedDate.toDateString()
      );
    } else if (this.viewMode === 'week') {
      const weekStart = new Date(this.selectedDate);
      weekStart.setDate(weekStart.getDate() - weekStart.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 6);
      
      filtered = filtered.filter(event => 
        event.date >= weekStart && event.date <= weekEnd
      );
    }

    // Filter by category
    if (this.selectedCategory !== 'all') {
      filtered = filtered.filter(event => 
        event.category.toLowerCase() === this.selectedCategory.toLowerCase()
      );
    }

    // Filter by status
    if (this.selectedStatus !== 'all') {
      const statusMap: { [key: string]: string } = {
        'upcoming': 'Upcoming',
        'live': 'Live',
        'ended': 'Ended'
      };
      filtered = filtered.filter(event => 
        statusMap[event.status] === this.selectedStatus
      );
    }

    // Filter by search query
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(query) ||
        event.venue.toLowerCase().includes(query) ||
        event.category.toLowerCase().includes(query)
      );
    }

    this.filteredEvents = filtered;
  }

  onCategoryChange(): void {
    this.filterEvents();
  }

  onStatusChange(): void {
    this.filterEvents();
  }

  onSearchChange(): void {
    this.filterEvents();
  }

  // View mode switching
  setViewMode(mode: 'month' | 'week' | 'day'): void {
    this.viewMode = mode;
    this.filterEvents();
  }

  // Event actions
  viewEvent(event: CalendarEvent): void {
    // In a real app, this would navigate to event details
    console.log('View event:', event);
  }

  bookEvent(event: CalendarEvent): void {
    // In a real app, this would navigate to booking
    console.log('Book event:', event);
  }

  getEventStatusColor(status: string): string {
    const colors: { [key: string]: string } = {
      'upcoming': '#3b82f6',
      'live': '#ef4444',
      'ended': '#6b7280'
    };
    return colors[status] || '#6b7280';
  }

  getEventStatusText(status: string): string {
    const texts: { [key: string]: string } = {
      'upcoming': 'Upcoming',
      'live': 'Live Now',
      'ended': 'Ended'
    };
    return texts[status] || 'Unknown';
  }

  formatEventDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }

  getWeekDays(): Date[] {
    const weekStart = new Date(this.selectedDate);
    weekStart.setDate(weekStart.getDate() - weekStart.getDay());
    
    const days: Date[] = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(weekStart);
      day.setDate(weekStart.getDate() + i);
      days.push(day);
    }
    return days;
  }

  getEventsForDay(date: Date): CalendarEvent[] {
    return this.events.filter(event => 
      event.date.toDateString() === date.toDateString()
    );
  }
}
