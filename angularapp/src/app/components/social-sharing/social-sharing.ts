import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { AuthService } from '../../service/auth.service';

interface Review {
  id: number;
  eventId: number;
  userId: number;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
  helpful: number;
  verified: boolean;
}

interface SocialShare {
  platform: string;
  url: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-social-sharing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './social-sharing.html',
  styleUrls: ['./social-sharing.css']
})
export class SocialSharingComponent implements OnInit {
  @Input() eventId!: number;
  @Input() eventTitle: string = 'Event';
  @Input() eventImage: string = '';
  @Input() eventUrl: string = '';
  
  reviews: Review[] = [];
  newReview = {
    rating: 5,
    comment: ''
  };
  showReviewForm = false;
  loading = false;
  error = '';
  success = false;

  socialPlatforms: SocialShare[] = [
    {
      platform: 'Facebook',
      url: 'https://www.facebook.com/sharer/sharer.php?u=',
      icon: '📘',
      color: '#1877f2'
    },
    {
      platform: 'Twitter',
      url: 'https://twitter.com/intent/tweet?text=',
      icon: '🐦',
      color: '#1da1f2'
    },
    {
      platform: 'WhatsApp',
      url: 'https://wa.me/?text=',
      icon: '💬',
      color: '#25d366'
    },
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/sharing/share-offsite/?url=',
      icon: '💼',
      color: '#0077b5'
    },
    {
      platform: 'Telegram',
      url: 'https://t.me/share/url?url=',
      icon: '✈️',
      color: '#0088cc'
    },
    {
      platform: 'Email',
      url: 'mailto:?subject=',
      icon: '📧',
      color: '#ea4335'
    }
  ];

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadReviews();
  }

  private loadReviews(): void {
    this.loading = true;
    
    // Simulate API call to load reviews
    setTimeout(() => {
      this.reviews = this.generateSampleReviews();
      this.loading = false;
    }, 1000);
  }

  private generateSampleReviews(): Review[] {
    return [
      {
        id: 1,
        eventId: this.eventId,
        userId: 1,
        userName: 'Sarah Johnson',
        userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        rating: 5,
        comment: 'Amazing event! The atmosphere was incredible and the music was fantastic. Highly recommend!',
        createdAt: '2024-01-15T10:30:00Z',
        helpful: 12,
        verified: true
      },
      {
        id: 2,
        eventId: this.eventId,
        userId: 2,
        userName: 'Mike Chen',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        rating: 4,
        comment: 'Great venue and good organization. Only minor issue was the parking situation.',
        createdAt: '2024-01-14T15:45:00Z',
        helpful: 8,
        verified: true
      },
      {
        id: 3,
        eventId: this.eventId,
        userId: 3,
        userName: 'Emma Davis',
        userAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
        rating: 5,
        comment: 'Perfect evening! Everything was well organized and the staff was very helpful.',
        createdAt: '2024-01-13T20:15:00Z',
        helpful: 15,
        verified: false
      }
    ];
  }

  shareEvent(platform: SocialShare): void {
    const shareText = `Check out this amazing event: ${this.eventTitle}`;
    const shareUrl = encodeURIComponent(this.eventUrl || window.location.href);
    const shareMessage = encodeURIComponent(shareText);
    
    let finalUrl = '';
    
    if (platform.platform === 'Email') {
      finalUrl = `${platform.url}${shareMessage}&body=${shareUrl}`;
    } else if (platform.platform === 'WhatsApp' || platform.platform === 'Telegram') {
      finalUrl = `${platform.url}${shareMessage} ${shareUrl}`;
    } else {
      finalUrl = `${platform.url}${shareMessage}&url=${shareUrl}`;
    }
    
    window.open(finalUrl, '_blank', 'width=600,height=400');
  }

  copyLink(): void {
    const url = this.eventUrl || window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      this.showSuccess('Link copied to clipboard!');
    }).catch(() => {
      this.showError('Failed to copy link');
    });
  }

  submitReview(): void {
    if (!this.newReview.comment.trim()) {
      this.error = 'Please write a review comment';
      return;
    }

    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      this.error = 'Please login to submit a review';
      return;
    }

    this.loading = true;
    this.error = '';

    // Simulate API call
    setTimeout(() => {
      const newReview: Review = {
        id: Date.now(),
        eventId: this.eventId,
        userId: currentUser.id!,
        userName: currentUser.name,
        rating: this.newReview.rating,
        comment: this.newReview.comment,
        createdAt: new Date().toISOString(),
        helpful: 0,
        verified: true
      };

      this.reviews.unshift(newReview);
      this.newReview = { rating: 5, comment: '' };
      this.showReviewForm = false;
      this.loading = false;
      this.showSuccess('Review submitted successfully!');
    }, 1500);
  }

  markHelpful(review: Review): void {
    review.helpful++;
    // In a real app, this would update the database
  }

  getAverageRating(): number {
    if (this.reviews.length === 0) return 0;
    const total = this.reviews.reduce((sum, review) => sum + review.rating, 0);
    return Math.round((total / this.reviews.length) * 10) / 10;
  }

  getRatingDistribution(): { [key: number]: number } {
    const distribution: { [key: number]: number } = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    this.reviews.forEach(review => {
      distribution[review.rating]++;
    });
    return distribution;
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }

  getStars(rating: number): string[] {
    return Array(5).fill(0).map((_, i) => i < rating ? '★' : '☆');
  }

  private showSuccess(message: string): void {
    this.success = true;
    setTimeout(() => {
      this.success = false;
    }, 3000);
  }

  private showError(message: string): void {
    this.error = message;
    setTimeout(() => {
      this.error = '';
    }, 5000);
  }
}
