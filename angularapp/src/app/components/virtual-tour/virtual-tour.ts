import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../service/api.service';
import { Venue } from '../../model/venue.model';

interface TourPoint {
  id: string;
  title: string;
  description: string;
  image: string;
  position: { x: number; y: number };
  type: 'entrance' | 'stage' | 'seating' | 'facility' | 'exit';
}

@Component({
  selector: 'app-virtual-tour',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './virtual-tour.html',
  styleUrls: ['./virtual-tour.css']
})
export class VirtualTourComponent implements OnInit {
  @Input() venueId?: number;
  @Input() eventId?: number;
  
  venue: Venue | null = null;
  tourPoints: TourPoint[] = [];
  currentPoint: TourPoint | null = null;
  isFullscreen = false;
  loading = true;

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadVenueData();
  }

  private loadVenueData(): void {
    if (this.venueId) {
      this.apiService.getVenueById(this.venueId).subscribe({
        next: (venue) => {
          this.venue = venue;
          this.generateTourPoints();
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading venue:', error);
          this.loading = false;
        }
      });
    } else {
      this.generateTourPoints();
      this.loading = false;
    }
  }

  private generateTourPoints(): void {
    // Generate virtual tour points based on venue type
    this.tourPoints = [
      {
        id: 'entrance',
        title: 'Main Entrance',
        description: 'Welcome to the venue! This is the main entrance with easy access and security check.',
        image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
        position: { x: 20, y: 80 },
        type: 'entrance'
      },
      {
        id: 'stage',
        title: 'Main Stage',
        description: 'The heart of the venue! This is where all the action happens with state-of-the-art sound and lighting.',
        image: 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=400&h=300&fit=crop',
        position: { x: 50, y: 30 },
        type: 'stage'
      },
      {
        id: 'seating',
        title: 'Seating Area',
        description: 'Comfortable seating with great views of the stage. Multiple tiers for different experiences.',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop',
        position: { x: 70, y: 60 },
        type: 'seating'
      },
      {
        id: 'bar',
        title: 'Refreshment Bar',
        description: 'Fully stocked bar with drinks and snacks. Quick service to keep the party going!',
        image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400&h=300&fit=crop',
        position: { x: 30, y: 50 },
        type: 'facility'
      },
      {
        id: 'restroom',
        title: 'Restrooms',
        description: 'Clean and well-maintained restroom facilities for your comfort.',
        image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
        position: { x: 80, y: 20 },
        type: 'facility'
      },
      {
        id: 'exit',
        title: 'Emergency Exit',
        description: 'Safety first! Emergency exits are clearly marked and easily accessible.',
        image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
        position: { x: 10, y: 20 },
        type: 'exit'
      }
    ];
  }

  selectTourPoint(point: TourPoint): void {
    this.currentPoint = point;
  }

  closeTourPoint(): void {
    this.currentPoint = null;
  }

  toggleFullscreen(): void {
    this.isFullscreen = !this.isFullscreen;
  }

  getPointIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'entrance': '🚪',
      'stage': '🎭',
      'seating': '🪑',
      'facility': '🍹',
      'exit': '🚪'
    };
    return icons[type] || '📍';
  }

  getPointColor(type: string): string {
    const colors: { [key: string]: string } = {
      'entrance': '#4ade80',
      'stage': '#f59e0b',
      'seating': '#3b82f6',
      'facility': '#8b5cf6',
      'exit': '#ef4444'
    };
    return colors[type] || '#6b7280';
  }
}
