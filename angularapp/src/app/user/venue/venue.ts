import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-venue',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './venue.html',
  styleUrls: ['./venue.css']
})
export class Venue implements OnInit {
  venues = [
    {
      id: 1,
      name: 'Sunburn Union',
      location: 'Koramangala, Bengaluru',
      capacity: 500,
      type: 'Indoor',
      amenities: ['AC', 'Parking', 'Sound System', 'Lighting'],
      rating: 4.5,
      price: 250,
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=500&h=300&fit=crop',
      description: 'Premium indoor venue with state-of-the-art facilities'
    },
    {
      id: 2,
      name: 'Club Inferno',
      location: 'Indiranagar, Bengaluru',
      capacity: 300,
      type: 'Indoor',
      amenities: ['AC', 'Bar', 'Dance Floor', 'VIP Area'],
      rating: 4.2,
      price: 350,
      image: 'https://images.unsplash.com/photo-1571266022943-4d2a3e5a0b8a?w=500&h=300&fit=crop',
      description: 'Trendy club with modern amenities and great atmosphere'
    },
    {
      id: 3,
      name: 'Gujarati Samaj',
      location: 'Jayanagar, Bengaluru',
      capacity: 200,
      type: 'Indoor',
      amenities: ['AC', 'Parking', 'Stage', 'Catering'],
      rating: 4.7,
      price: 200,
      image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=500&h=300&fit=crop',
      description: 'Traditional venue perfect for cultural events'
    },
    {
      id: 4,
      name: 'BDA Complex Ground',
      location: 'Doddabanahalli, Bengaluru',
      capacity: 1000,
      type: 'Outdoor',
      amenities: ['Parking', 'Security', 'Food Stalls', 'Restrooms'],
      rating: 4.0,
      price: 150,
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=500&h=300&fit=crop',
      description: 'Large outdoor space perfect for festivals and concerts'
    }
  ];

  filteredVenues = [...this.venues];
  searchQuery = '';
  selectedType = 'All';
  selectedCapacity = 'All';
  types = ['All', 'Indoor', 'Outdoor'];
  capacities = ['All', 'Small (1-200)', 'Medium (201-500)', 'Large (500+)'];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadVenues();
  }

  loadVenues(): void {
    console.log('Loading venues...');
  }

  goBack(): void {
    this.router.navigate(['/user']);
  }

  navigateToHome(): void {
    this.router.navigate(['/user']);
  }

  filterVenues(): void {
    this.filteredVenues = this.venues.filter(venue => {
      const matchesSearch = venue.name.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
                           venue.location.toLowerCase().includes(this.searchQuery.toLowerCase());
      const matchesType = this.selectedType === 'All' || venue.type === this.selectedType;
      const matchesCapacity = this.selectedCapacity === 'All' || 
        (this.selectedCapacity === 'Small (1-200)' && venue.capacity <= 200) ||
        (this.selectedCapacity === 'Medium (201-500)' && venue.capacity > 200 && venue.capacity <= 500) ||
        (this.selectedCapacity === 'Large (500+)' && venue.capacity > 500);
      
      return matchesSearch && matchesType && matchesCapacity;
    });
  }

  onSearchChange(): void {
    this.filterVenues();
  }

  onTypeChange(): void {
    this.filterVenues();
  }

  onCapacityChange(): void {
    this.filterVenues();
  }

  bookVenue(venueId: number): void {
    console.log('Booking venue:', venueId);
    this.router.navigate(['/user/booking']);
  }

  viewVenueDetails(venueId: number): void {
    console.log('Viewing venue details:', venueId);
    // Navigate to venue details page or open modal
  }

  getRatingStars(rating: number): string[] {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }
    if (hasHalfStar) {
      stars.push('☆');
    }
    while (stars.length < 5) {
      stars.push('☆');
    }
    return stars;
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0
    }).format(amount);
  }
}
