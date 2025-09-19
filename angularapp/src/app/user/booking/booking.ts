import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent implements OnInit {
  constructor(private router: Router) {}

  // Search and filtering
  searchQuery = '';
  selectedDateFilter = 'all';
  selectedPackages: string[] = [];
  selectedTags: string[] = [];
  selectedPriceRange = '';
  selectedLocation = '';

  // Filter sections expansion state
  expandedSections = {
    packages: true,
    tags: true,
    price: true,
    location: true
  };

  // Filter options
  packages = ['Ladies', 'Couple', 'Stag', 'Couple ( Offer Price )', 'Stag ( offer price )'];
  eventTags = ['Bollywood Night', '#Marathahalli', 'DJ Party Night', 'Dance Pub', 'Best DJ', 'Night life', 'Fun Tonight'];
  priceRanges = ['Free', '0-500', '500-1500', 'above 1500'];
  locations = [
    { name: 'Koramangala', count: 8 },
    { name: 'Rajarajeshwari Nagar', count: 2 }
  ];

  // Events data
  allEvents = [
    {
      title: 'Dandiya and DJ Fusion',
      location: 'BDA Complex Ground, Doddabanahalli, ...',
      datetime: 'Tue 30 Sep 07 : 45 PM',
      tags: ['Club & Parties', 'Bengaluru', 'Live Music', '30 Sep'],
      price: '250',
      discount: '10% OFF*',
      image: 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=400&h=300&fit=crop',
      packages: ['Couple', 'Stag'],
      priceRange: '0-500',
      locationArea: 'Koramangala'
    },
    {
      title: 'Dandiya night',
      location: 'TOYRE, Bengaluru',
      datetime: 'Fri 26 Sep 04 : 00 PM',
      tags: ['Club & Parties', 'Bengaluru', 'Live Music', '26 Sep'],
      price: '99',
      discount: '10% OFF*',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
      packages: ['Ladies', 'Couple'],
      priceRange: '0-500',
      locationArea: 'Koramangala'
    },
    {
      title: 'Dandiya Utsav 2025 At Nexus Mall Koramangala',
      location: 'nexus, Bengaluru',
      datetime: 'Sat 27 Sep 04 : 00 PM',
      tags: ['Club & Parties', 'Bengaluru', 'Live Music', '27 Sep'],
      price: '499',
      discount: '10% OFF*',
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop',
      packages: ['Couple', 'Stag'],
      priceRange: '0-500',
      locationArea: 'Koramangala'
    },
    {
      title: 'DANDIYA GARBA',
      location: 'HOWLN PUB, Bengaluru',
      datetime: 'Mon 22 Sep 04 : 00 PM',
      tags: ['Club & Parties', 'Bengaluru', 'Live Music', '22 Sep'],
      price: '199',
      discount: '10% OFF*',
      image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400&h=300&fit=crop',
      packages: ['Ladies', 'Couple'],
      priceRange: '0-500',
      locationArea: 'Rajarajeshwari Nagar'
    },
    {
      title: 'Navratri Dandiya Mahotsav',
      location: 'Sunburn Union, Koramangala',
      datetime: 'Wed 25 Sep 06 : 00 PM',
      tags: ['Festival', 'Bengaluru', 'Traditional', '25 Sep'],
      price: '350',
      discount: '200 OFF*',
      image: 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=400&h=300&fit=crop',
      packages: ['Couple', 'Stag'],
      priceRange: '0-500',
      locationArea: 'Koramangala'
    },
    {
      title: 'RR Nagar Dhandiya Nights',
      location: 'RR Nagar Community Hall',
      datetime: 'Thu 28 Sep 07 : 30 PM',
      tags: ['Community', 'Bengaluru', 'Cultural', '28 Sep'],
      price: '150',
      discount: '10% OFF*',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop',
      packages: ['Ladies', 'Couple'],
      priceRange: '0-500',
      locationArea: 'Rajarajeshwari Nagar'
    }
  ];

  filteredEvents = this.allEvents;

  ngOnInit(): void {
    this.filterEvents();
  }

  // Filter methods
  filterEvents(): void {
    let filtered = [...this.allEvents];

    // Search filter
    if (this.searchQuery.trim()) {
      filtered = filtered.filter(event => 
        event.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        event.tags.some(tag => tag.toLowerCase().includes(this.searchQuery.toLowerCase()))
      );
    }

    // Package filter
    if (this.selectedPackages.length > 0) {
      filtered = filtered.filter(event => 
        this.selectedPackages.some(pkg => event.packages.includes(pkg))
      );
    }

    // Tag filter
    if (this.selectedTags.length > 0) {
      filtered = filtered.filter(event => 
        this.selectedTags.some(tag => event.tags.includes(tag))
      );
    }

    // Price filter
    if (this.selectedPriceRange) {
      filtered = filtered.filter(event => event.priceRange === this.selectedPriceRange);
    }

    // Location filter
    if (this.selectedLocation) {
      filtered = filtered.filter(event => event.locationArea === this.selectedLocation);
    }

    this.filteredEvents = filtered;
  }

  setDateFilter(filter: string): void {
    this.selectedDateFilter = filter;
    this.filterEvents();
  }

  togglePackage(packageName: string): void {
    const index = this.selectedPackages.indexOf(packageName);
    if (index > -1) {
      this.selectedPackages.splice(index, 1);
    } else {
      this.selectedPackages.push(packageName);
    }
    this.filterEvents();
  }

  toggleTag(tag: string): void {
    const index = this.selectedTags.indexOf(tag);
    if (index > -1) {
      this.selectedTags.splice(index, 1);
    } else {
      this.selectedTags.push(tag);
    }
    this.filterEvents();
  }

  setPriceRange(priceRange: string): void {
    this.selectedPriceRange = this.selectedPriceRange === priceRange ? '' : priceRange;
    this.filterEvents();
  }

  setLocation(location: string): void {
    this.selectedLocation = this.selectedLocation === location ? '' : location;
    this.filterEvents();
  }

  toggleFilterSection(section: string): void {
    this.expandedSections[section as keyof typeof this.expandedSections] = 
      !this.expandedSections[section as keyof typeof this.expandedSections];
  }

  clearAllFilters(): void {
    this.searchQuery = '';
    this.selectedDateFilter = 'all';
    this.selectedPackages = [];
    this.selectedTags = [];
    this.selectedPriceRange = '';
    this.selectedLocation = '';
    this.filterEvents();
  }

  bookTicket(event: any): void {
    console.log('Booking ticket for:', event.title);
    // Navigate to event details page
    this.router.navigate(['/user/event']);
  }

  goBack(): void {
    this.router.navigate(['/user']);
  }
}
