import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-landing',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './user-landing.html',
  styleUrls: ['./user-landing.css']
})
export class UserLanding implements OnInit, OnDestroy {
  current = 0;
  intervalId: any;
  eventIntervalId: any; // New interval for event slider
  showCityModal = false;
  showAllEvents = false;
  selectedCity = 'Bengaluru';
  citySearchQuery = '';
  
  // Event slider properties
  currentEventIndex = 0;
  eventsPerView = 4;
  maxEventIndex = 0;
  
  // Touch/swipe properties
  touchStartX = 0;
  touchEndX = 0;

  featuredEvents = [
    {
      title: 'Dandiya and DJ Fusion',
      location: 'BDA Complex Ground, Doddabanahalli, ...',
      datetime: 'Tue 30 Sep 07 : 45 PM',
      tags: ['Club & Parties', 'Bengaluru', 'Live Music', '30 Sep'],
      price: '250',
      image: 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=400&h=300&fit=crop'
    },
    {
      title: 'Dandiya night',
      location: 'TOYRE, Bengaluru',
      datetime: 'Fri 26 Sep 04 : 00 PM',
      tags: ['Club & Parties', 'Bengaluru', 'Live Music', '26 Sep'],
      price: '99',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop'
    },
    {
      title: 'Dandiya Utsav 2025 At Nexus Mall Koramangala',
      location: 'nexus, Bengaluru',
      datetime: 'Sat 27 Sep 04 : 00 PM',
      tags: ['Club & Parties', 'Bengaluru', 'Live Music', '27 Sep'],
      price: '499',
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop'
    },
    {
      title: 'DANDIYA GARBA',
      location: 'HOWLN PUB, Bengaluru',
      datetime: 'Mon 22 Sep 04 : 00 PM',
      tags: ['Club & Parties', 'Bengaluru', 'Live Music', '22 Sep'],
      price: '199',
      image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400&h=300&fit=crop'
    },
    {
      title: 'Navratri Dandiya Mahotsav',
      location: 'Sunburn Union, Koramangala',
      datetime: 'Wed 25 Sep 06 : 00 PM',
      tags: ['Festival', 'Bengaluru', 'Traditional', '25 Sep'],
      price: '350',
      image: 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=400&h=300&fit=crop'
    },
    {
      title: 'RR Nagar Dhandiya Nights',
      location: 'RR Nagar Community Hall',
      datetime: 'Thu 28 Sep 07 : 30 PM',
      tags: ['Community', 'Bengaluru', 'Cultural', '28 Sep'],
      price: '150',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop'
    },
    {
      title: 'Electronic Dandiya Night',
      location: 'Club Inferno, Indiranagar',
      datetime: 'Fri 29 Sep 08 : 00 PM',
      tags: ['Electronic', 'Bengaluru', 'Modern', '29 Sep'],
      price: '450',
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop'
    },
    {
      title: 'Traditional Garba Night',
      location: 'Gujarati Samaj, Jayanagar',
      datetime: 'Sat 30 Sep 06 : 30 PM',
      tags: ['Traditional', 'Bengaluru', 'Cultural', '30 Sep'],
      price: '200',
      image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=400&h=300&fit=crop'
    },
    {
      title: 'DJ Dandiya Fusion',
      location: 'SkyDeck, Whitefield',
      datetime: 'Sun 01 Oct 07 : 00 PM',
      tags: ['DJ', 'Bengaluru', 'Fusion', '01 Oct'],
      price: '300',
      image: 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=400&h=300&fit=crop'
    },
    {
      title: 'Family Dandiya Night',
      location: 'BDA Complex, HSR Layout',
      datetime: 'Mon 02 Oct 06 : 00 PM',
      tags: ['Family', 'Bengaluru', 'Community', '02 Oct'],
      price: '180',
      image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop'
    }
  ];

  galleryVenues = [
    { name: 'Macaw', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=300&h=200&fit=crop' },
    { name: 'Toca Brigade', image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=300&h=200&fit=crop' },
    { name: 'Toca', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=200&fit=crop' },
    { name: 'Vapour_indiranagar', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=200&fit=crop' },
    { name: 'Big Baadshah', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=300&h=200&fit=crop' },
    { name: 'Just Blr', image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=300&h=200&fit=crop' },
    { name: 'Boho Koramagala', image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=200&fit=crop' },
    { name: 'Hungry Hippie', image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=200&fit=crop' },
    { name: 'Happy Brew', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=300&h=200&fit=crop' },
    { name: 'Gillys', image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=300&h=200&fit=crop' }
  ];

  popularCities = [
    { name: 'Mumbai', icon: '🏛️' },
    { name: 'Delhi-NCR', icon: '🏛️' },
    { name: 'Bengaluru', icon: '🏛️' },
    { name: 'Hyderabad', icon: '🕌' },
    { name: 'Ahmedabad', icon: '🕌' },
    { name: 'Chandigarh', icon: '✋' },
    { name: 'Chennai', icon: '🛕' },
    { name: 'Pune', icon: '🏰' },
    { name: 'Kolkata', icon: '🏛️' },
    { name: 'Kochi', icon: '🚤' }
  ];

  otherCities = [
    'Aalo', 'Abohar', 'Abu Road', 'Achampet', 'Addanki', 'Adilabad', 'Adimali', 'Adipur', 'Agar Malwa', 'Agartala',
    'Agiripalli', 'Agra', 'Ahmedgarh', 'Ahore', 'Aizawl', 'Ajmer', 'Akbarpur', 'Akividu', 'Akluj', 'Akola',
    'Alakode', 'Alangudi', 'Alangulam', 'Alappuzha', 'Alathur', 'Alibaug', 'Aligarh', 'Alipurduar', 'Allagadda', 'Almora',
    'Alwar', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner',
    'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner',
    'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner',
    'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner',
    'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner',
    'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner',
    'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner', 'Amalapuram', 'Amalner'
  ];

  filteredOtherCities: any[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Auto-slide hero section every 6s
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 6000);
    
    // Auto-slide events every 2s
    this.eventIntervalId = setInterval(() => {
      this.nextEventSlide();
    }, 2000);
    
    // Initialize filtered cities
    this.filterCities();
    
    // Initialize event slider with responsive events per view
    this.updateEventsPerView();
    this.maxEventIndex = Math.max(0, this.featuredEvents.length - this.eventsPerView);
    
    // Listen for window resize
    window.addEventListener('resize', () => this.updateEventsPerView());
  }

  updateEventsPerView(): void {
    const width = window.innerWidth;
    if (width >= 1200) {
      this.eventsPerView = 4;
    } else if (width >= 900) {
      this.eventsPerView = 3;
    } else if (width >= 600) {
      this.eventsPerView = 2;
    } else {
      this.eventsPerView = 1;
    }
    
    // Update max index and ensure current index is valid
    this.maxEventIndex = Math.max(0, this.featuredEvents.length - this.eventsPerView);
    if (this.currentEventIndex > this.maxEventIndex) {
      this.currentEventIndex = this.maxEventIndex;
    }
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    if (this.eventIntervalId) {
      clearInterval(this.eventIntervalId);
    }
  }

  nextSlide(): void {
    this.current = (this.current + 1) % 2;
  }

  previousSlide(): void {
    this.current = (this.current - 1 + 2) % 2;
  }

  navigateToLogin(): void {
    this.router.navigate(['/user/login']);
  }

  navigateToBooking(): void {
    this.router.navigate(['/user/booking']);
  }

  // City Modal Methods
  toggleCityModal(): void {
    this.showCityModal = !this.showCityModal;
  }

  closeCityModal(): void {
    this.showCityModal = false;
  }

  selectCity(city: any): void {
    this.selectedCity = city.name || city;
    this.closeCityModal();
  }

  detectLocation(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you would reverse geocode the coordinates to get city name
          this.selectedCity = 'Bengaluru'; // Default for demo
          this.closeCityModal();
        },
        (error) => {
          console.log('Location access denied');
          this.selectedCity = 'Bengaluru'; // Default for demo
          this.closeCityModal();
        }
      );
    } else {
      this.selectedCity = 'Bengaluru'; // Default for demo
      this.closeCityModal();
    }
  }

  filterCities(): void {
    if (!this.citySearchQuery.trim()) {
      // Show all cities in rows of 3
      this.filteredOtherCities = [];
      for (let i = 0; i < this.otherCities.length; i += 3) {
        this.filteredOtherCities.push(this.otherCities.slice(i, i + 3));
      }
    } else {
      // Filter cities based on search query
      const filtered = this.otherCities.filter(city => 
        city.toLowerCase().includes(this.citySearchQuery.toLowerCase())
      );
      this.filteredOtherCities = [];
      for (let i = 0; i < filtered.length; i += 3) {
        this.filteredOtherCities.push(filtered.slice(i, i + 3));
      }
    }
  }

  // Event Slider Methods
  nextEventSlide(): void {
    if (this.currentEventIndex < this.maxEventIndex) {
      this.currentEventIndex++;
    } else {
      this.currentEventIndex = 0; // Loop back to start
    }
  }

  prevEventSlide(): void {
    if (this.currentEventIndex > 0) {
      this.currentEventIndex--;
    } else {
      this.currentEventIndex = this.maxEventIndex; // Loop to end
    }
  }

  getVisibleEvents(): any[] {
    return this.featuredEvents.slice(this.currentEventIndex, this.currentEventIndex + this.eventsPerView);
  }

  canSlideNext(): boolean {
    return this.currentEventIndex < this.maxEventIndex;
  }

  canSlidePrev(): boolean {
    return this.currentEventIndex > 0;
  }

  // Touch/Swipe Methods
  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0].clientX;
  }

  onTouchEnd(event: TouchEvent): void {
    this.touchEndX = event.changedTouches[0].clientX;
    this.handleSwipe();
  }

  handleSwipe(): void {
    const swipeThreshold = 50; // Minimum distance for a swipe
    const swipeDistance = this.touchStartX - this.touchEndX;

    if (Math.abs(swipeDistance) > swipeThreshold) {
      if (swipeDistance > 0) {
        // Swipe left - go to next
        this.nextEventSlide();
      } else {
        // Swipe right - go to previous
        this.prevEventSlide();
      }
    }
  }

  // Mouse drag support
  onMouseDown(event: MouseEvent): void {
    this.touchStartX = event.clientX;
    event.preventDefault();
  }

  onMouseUp(event: MouseEvent): void {
    this.touchEndX = event.clientX;
    this.handleSwipe();
  }

  // Pause auto-slide when user interacts
  pauseEventSlider(): void {
    if (this.eventIntervalId) {
      clearInterval(this.eventIntervalId);
    }
  }

  // Resume auto-slide
  resumeEventSlider(): void {
    this.eventIntervalId = setInterval(() => {
      this.nextEventSlide();
    }, 2000);
  }

  // Pause on hover, resume on leave
  onEventSliderHover(): void {
    this.pauseEventSlider();
  }

  onEventSliderLeave(): void {
    this.resumeEventSlider();
  }

  // Toggle all events view
  toggleAllEvents(): void {
    this.showAllEvents = !this.showAllEvents;
    
    // Pause auto-slide when showing all events
    if (this.showAllEvents) {
      this.pauseEventSlider();
    } else {
      this.resumeEventSlider();
    }
  }
}
