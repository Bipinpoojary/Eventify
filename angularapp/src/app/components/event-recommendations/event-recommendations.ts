import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../service/api.service';
import { Event as EventModel } from '../../model/event.model';

interface UserPreference {
  categories: string[];
  priceRange: { min: number; max: number };
  locations: string[];
  timeSlots: string[];
  pastBookings: number[];
}

interface Recommendation {
  event: EventModel;
  score: number;
  reasons: string[];
  matchPercentage: number;
}

@Component({
  selector: 'app-event-recommendations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './event-recommendations.html',
  styleUrls: ['./event-recommendations.css']
})
export class EventRecommendationsComponent implements OnInit {
  @Input() userId?: number;
  
  recommendations: Recommendation[] = [];
  loading = true;
  userPreferences: UserPreference = {
    categories: [],
    priceRange: { min: 0, max: 1000 },
    locations: [],
    timeSlots: [],
    pastBookings: []
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadUserPreferences();
    this.generateRecommendations();
  }

  private loadUserPreferences(): void {
    // In a real app, this would come from user profile and booking history
    this.userPreferences = {
      categories: ['Festival', 'Cultural', 'Music', 'Dance'],
      priceRange: { min: 100, max: 500 },
      locations: ['Bengaluru', 'Koramangala', 'Whitefield'],
      timeSlots: ['evening', 'night'],
      pastBookings: [1, 2, 3] // Event IDs user has booked before
    };
  }

  private generateRecommendations(): void {
    this.loading = true;
    
    this.apiService.getAllEvents().subscribe({
      next: (events) => {
        this.recommendations = this.calculateRecommendations(events);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading events for recommendations:', error);
        // Use fallback data for recommendations
        this.recommendations = this.getMockRecommendations();
        this.loading = false;
      }
    });
  }

  private getMockRecommendations(): Recommendation[] {
    const mockEvents: EventModel[] = [
      {
        id: 1,
        title: 'Navratri Dandiya Mahotsav 2025',
        description: 'Traditional Gujarati dance celebration',
        startTime: '2025-10-15T19:00:00Z',
        endTime: '2025-10-15T23:00:00Z',
        category: 'Cultural',
        venue: { name: 'Grand Ballroom, Mumbai' },
        bannerUrl: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop'
      },
      {
        id: 2,
        title: 'Electronic Music Festival',
        description: 'EDM and electronic music extravaganza',
        startTime: '2025-10-20T20:00:00Z',
        endTime: '2025-10-21T02:00:00Z',
        category: 'Music',
        venue: { name: 'Sunburn Arena, Goa' },
        bannerUrl: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop'
      },
      {
        id: 3,
        title: 'Comedy Night Special',
        description: 'Stand-up comedy with top comedians',
        startTime: '2025-10-25T19:30:00Z',
        endTime: '2025-10-25T22:00:00Z',
        category: 'Comedy',
        venue: { name: 'Comedy Club, Delhi' },
        bannerUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop'
      }
    ];

    return this.calculateRecommendations(mockEvents);
  }

  private calculateRecommendations(events: EventModel[]): Recommendation[] {
    const recommendations: Recommendation[] = [];
    
    events.forEach(event => {
      const score = this.calculateEventScore(event);
      if (score > 0.3) { // Only recommend events with score > 30%
        recommendations.push({
          event,
          score,
          reasons: this.getRecommendationReasons(event),
          matchPercentage: Math.round(score * 100)
        });
      }
    });

    return recommendations
      .sort((a, b) => b.score - a.score)
      .slice(0, 6); // Top 6 recommendations
  }

  private calculateEventScore(event: EventModel): number {
    let score = 0;
    let factors = 0;

    // Category match
    if (event.category && this.userPreferences.categories.includes(event.category)) {
      score += 0.3;
    }
    factors++;

    // Price range match
    const eventPrice = this.getEventPrice(event);
    if (eventPrice >= this.userPreferences.priceRange.min && 
        eventPrice <= this.userPreferences.priceRange.max) {
      score += 0.25;
    }
    factors++;

    // Location match
    if (event.venue?.city && this.userPreferences.locations.includes(event.venue.city)) {
      score += 0.2;
    }
    factors++;

    // Time slot match
    const timeSlot = this.getTimeSlot(event.startTime);
    if (timeSlot && this.userPreferences.timeSlots.includes(timeSlot)) {
      score += 0.15;
    }
    factors++;

    // Popularity factor (simulated)
    const popularity = Math.random() * 0.1; // 0-10% bonus
    score += popularity;
    factors++;

    return factors > 0 ? score / factors : 0;
  }

  private getRecommendationReasons(event: EventModel): string[] {
    const reasons: string[] = [];
    
    if (event.category && this.userPreferences.categories.includes(event.category)) {
      reasons.push(`Matches your interest in ${event.category} events`);
    }
    
    const eventPrice = this.getEventPrice(event);
    if (eventPrice >= this.userPreferences.priceRange.min && 
        eventPrice <= this.userPreferences.priceRange.max) {
      reasons.push('Fits your budget range');
    }
    
    if (event.venue?.city && this.userPreferences.locations.includes(event.venue.city)) {
      reasons.push(`Located in ${event.venue.city}`);
    }
    
    const timeSlot = this.getTimeSlot(event.startTime);
    if (timeSlot && this.userPreferences.timeSlots.includes(timeSlot)) {
      reasons.push(`Perfect for ${timeSlot} events`);
    }
    
    if (reasons.length === 0) {
      reasons.push('Popular choice among similar users');
    }
    
    return reasons;
  }

  private getEventPrice(event: EventModel): number {
    // This would typically come from ticket pricing
    return 299; // Default price
  }

  private getTimeSlot(startTime?: string): string {
    if (!startTime) return '';
    
    const hour = new Date(startTime).getHours();
    if (hour >= 6 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 17) return 'afternoon';
    if (hour >= 17 && hour < 21) return 'evening';
    return 'night';
  }

  refreshRecommendations(): void {
    this.generateRecommendations();
  }

  getScoreColor(score: number): string {
    if (score >= 0.8) return '#4ade80'; // Green
    if (score >= 0.6) return '#fbbf24'; // Yellow
    if (score >= 0.4) return '#f97316'; // Orange
    return '#ef4444'; // Red
  }

  formatEventDate(dateTime?: string): string {
    if (!dateTime) return 'TBD';
    return new Date(dateTime).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  }
}
