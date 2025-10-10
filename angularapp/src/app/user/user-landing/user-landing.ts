import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { AuthService } from '../../service/auth.service';
import { LocationService } from '../../service/location.service';
import { AnalyticsService } from '../../service/analytics.service';
import { NotificationService } from '../../service/notification.service';
import { PaymentService } from '../../service/payment.service';
import { RealtimeDataService, RealTimeEventData } from '../../service/realtime-data.service';
import { WebSocketService } from '../../service/websocket.service';
import { Event as EventModel } from '../../model/event.model';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-user-landing',
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './user-landing.html',
  styleUrls: ['./user-landing.css']
})
export class UserLanding implements OnInit, OnDestroy {
  current = 0;
  intervalId: any;
  showCityModal = false;
  selectedCity = 'Bengaluru';
  citySearchQuery = '';
  isLocationLocked = false;
  private subscriptions: Subscription[] = [];
  
  // Popular events properties
  currentPopularEventIndex = 0;
  popularEventsInterval: any;
  
  // Ticket offers properties
  currentOfferIndex = 0;
  currentOfferOffset = 0;
  ticketOffersInterval: any;

  // API data
  loading = true;
  error = '';
  citiesLoading = false;
  
  // Hytix-like enhanced properties
  eventTypes: any[] = [];
  organizers: any[] = [];
  featuredEvents: EventModel[] = [];
  upcomingEvents: EventModel[] = [];
  dashboardMetrics: any = null;
  notifications: any[] = [];
  unreadNotificationCount = 0;
  searchSuggestions: string[] = [];
  showSearchSuggestions = false;
  selectedEventType = '';
  selectedOrganizer = '';
  priceRange = { min: 0, max: 10000 };
  dateRange = { start: '', end: '' };
  sortBy = 'popularity';
  filtersApplied = false;
  showFilters = false;
  showNotifications = false;


  // Popular events for auto-sliding feature
  popularEvents = [
    {
      id: 7,
      brand: 'sunburn UNION',
      title: 'DANDIYA 2025',
      location: 'KORAMANGALA',
      date: '22 SEPT - 01 OCT',
      features: 'LIVE MUSIC | DJ | DHOL | FESTIVE DECOR<br>PHOTO BOOTH | GARBA DANCERS & MANY MORE',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80',
      discount: 'FLAT ₹200 OFF<br>EXCLUSIVE ON EVENTIFY',
      eventName: 'Navratri Dandiya Mahotsav 2...',
      venue: 'Sunburn Union'
    },
    {
      id: 8,
      brand: 'BOHO Events',
      title: 'ELECTRONIC FEST 2025',
      location: 'SARJAPURA',
      date: '15 OCT - 17 OCT',
      features: 'INTERNATIONAL DJs | LIVE PERFORMANCES<br>FOOD COURT | MERCHANDISE STALLS',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&q=80',
      discount: 'EARLY BIRD ₹300 OFF<br>LIMITED TIME OFFER',
      eventName: 'Electronic Music Festival 2025...',
      venue: 'BOHO Sarjapura'
    },
    {
      id: 9,
      brand: 'THE FIXX',
      title: 'COMEDY NIGHT SPECIAL',
      location: 'INDIRANAGAR',
      date: '25 OCT 2025',
      features: 'TOP COMEDIANS | STAND-UP SPECIALS<br>OPEN MIC | FOOD & BEVERAGES',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&q=80',
      discount: 'COMBO OFFER ₹150 OFF<br>INCLUDES DINNER',
      eventName: 'Laugh Out Loud Comedy Night...',
      venue: 'THE FIXX Indiranagar'
    },
    {
      id: 10,
      brand: 'Tesorio Events',
      title: 'BOLLYWOOD NIGHT',
      location: 'HSR LAYOUT',
      date: '02 NOV - 03 NOV',
      features: 'BOLLYWOOD HITS | DANCE COMPETITION<br>PHOTO BOOTH | PRIZE DISTRIBUTION',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
      discount: 'GROUP DISCOUNT ₹500 OFF<br>FOR 4+ PEOPLE',
      eventName: 'Bollywood Dance Night 2025...',
      venue: 'Tesorio HSR'
    },
    {
      id: 11,
      brand: 'SkyDeck',
      title: 'ROOFTOP PARTY',
      location: 'KORAMANGALA',
      date: '08 NOV 2025',
      features: 'CITY VIEW | POOL PARTY | DJ SETS<br>COCKTAILS | BBQ SPECIALS',
      image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop&q=80',
      discount: 'HAPPY HOUR 50% OFF<br>ON DRINKS',
      eventName: 'Sky High Rooftop Party...',
      venue: 'SkyDeck Koramangala'
    }
  ];

  // Location-based event data
  locationEvents: { [key: string]: any[] } = {
    'Delhi': [
      {
        id: 1,
        brand: 'Delhi Events Co',
        title: 'DELHI MUSIC FEST 2025',
        location: 'CONNAUGHT PLACE',
        date: '22 SEPT - 01 OCT',
        features: 'LIVE MUSIC | DJ | FESTIVE DECOR<br>PHOTO BOOTH | DANCERS & MANY MORE',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80',
        discount: 'FLAT ₹200 OFF<br>EXCLUSIVE ON EVENTIFY',
        eventName: 'Delhi Music Festival 2025...',
        venue: 'Delhi Convention Center'
      },
      {
        id: 2,
        brand: 'Delhi Party Hub',
        title: 'ELECTRONIC NIGHT',
        location: 'GURGAON',
        date: '15 OCT - 17 OCT',
        features: 'INTERNATIONAL DJs | LIVE PERFORMANCES<br>FOOD COURT | MERCHANDISE STALLS',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&q=80',
        discount: 'EARLY BIRD ₹300 OFF<br>LIMITED TIME OFFER',
        eventName: 'Electronic Music Night...',
        venue: 'Gurgaon Club'
      },
      {
        id: 3,
        brand: 'Delhi Comedy Club',
        title: 'COMEDY NIGHT SPECIAL',
        location: 'KAROL BAGH',
        date: '25 OCT 2025',
        features: 'TOP COMEDIANS | STAND-UP SPECIALS<br>OPEN MIC | FOOD & BEVERAGES',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&q=80',
        discount: 'COMBO OFFER ₹150 OFF<br>INCLUDES DINNER',
        eventName: 'Laugh Out Loud Comedy Night...',
        venue: 'Karol Bagh Theater'
      },
      {
        id: 4,
        brand: 'Delhi Events',
        title: 'BOLLYWOOD NIGHT',
        location: 'NOIDA',
        date: '02 NOV - 03 NOV',
        features: 'BOLLYWOOD HITS | DANCE COMPETITION<br>PHOTO BOOTH | PRIZE DISTRIBUTION',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
        discount: 'GROUP DISCOUNT ₹500 OFF<br>FOR 4+ PEOPLE',
        eventName: 'Bollywood Dance Night 2025...',
        venue: 'Noida Stadium'
      },
      {
        id: 5,
        brand: 'Delhi Rooftop',
        title: 'ROOFTOP PARTY',
        location: 'RAJIV CHOWK',
        date: '08 NOV 2025',
        features: 'ROOFTOP VIEWS | PREMIUM DRINKS<br>LIVE DJ | DANCE FLOOR',
        image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop&q=80',
        discount: 'HAPPY HOUR 50% OFF<br>ON ALL DRINKS',
        eventName: 'Sky High Rooftop Party...',
        venue: 'Rajiv Chowk Rooftop'
      }
    ],
    'Mumbai': [
      {
        id: 1,
        brand: 'Mumbai Events Co',
        title: 'MUMBAI MUSIC FEST 2025',
        location: 'BANDRA',
        date: '22 SEPT - 01 OCT',
        features: 'LIVE MUSIC | DJ | FESTIVE DECOR<br>PHOTO BOOTH | DANCERS & MANY MORE',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80',
        discount: 'FLAT ₹200 OFF<br>EXCLUSIVE ON EVENTIFY',
        eventName: 'Mumbai Music Festival 2025...',
        venue: 'Bandra Kurla Complex'
      },
      {
        id: 2,
        brand: 'Mumbai Party Hub',
        title: 'ELECTRONIC NIGHT',
        location: 'JUHU',
        date: '15 OCT - 17 OCT',
        features: 'INTERNATIONAL DJs | LIVE PERFORMANCES<br>FOOD COURT | MERCHANDISE STALLS',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&q=80',
        discount: 'EARLY BIRD ₹300 OFF<br>LIMITED TIME OFFER',
        eventName: 'Electronic Music Night...',
        venue: 'Juhu Beach Club'
      },
      {
        id: 3,
        brand: 'Mumbai Comedy Club',
        title: 'COMEDY NIGHT SPECIAL',
        location: 'ANDHERI',
        date: '25 OCT 2025',
        features: 'TOP COMEDIANS | STAND-UP SPECIALS<br>OPEN MIC | FOOD & BEVERAGES',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&q=80',
        discount: 'COMBO OFFER ₹150 OFF<br>INCLUDES DINNER',
        eventName: 'Laugh Out Loud Comedy Night...',
        venue: 'Andheri Theater'
      },
      {
        id: 4,
        brand: 'Mumbai Events',
        title: 'BOLLYWOOD NIGHT',
        location: 'POWAI',
        date: '02 NOV - 03 NOV',
        features: 'BOLLYWOOD HITS | DANCE COMPETITION<br>PHOTO BOOTH | PRIZE DISTRIBUTION',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
        discount: 'GROUP DISCOUNT ₹500 OFF<br>FOR 4+ PEOPLE',
        eventName: 'Bollywood Dance Night 2025...',
        venue: 'Powai Lake Club'
      },
      {
        id: 5,
        brand: 'Mumbai Rooftop',
        title: 'ROOFTOP PARTY',
        location: 'MARINE DRIVE',
        date: '08 NOV 2025',
        features: 'ROOFTOP VIEWS | PREMIUM DRINKS<br>LIVE DJ | DANCE FLOOR',
        image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop&q=80',
        discount: 'HAPPY HOUR 50% OFF<br>ON ALL DRINKS',
        eventName: 'Sky High Rooftop Party...',
        venue: 'Marine Drive Rooftop'
      }
    ],
    'Bangalore': [
      {
        id: 1,
        brand: 'sunburn UNION',
        title: 'DANDIYA 2025',
        location: 'KORAMANGALA',
        date: '22 SEPT - 01 OCT',
        features: 'LIVE MUSIC | DJ | DHOL | FESTIVE DECOR<br>PHOTO BOOTH | GARBA DANCERS & MANY MORE',
        image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80',
        discount: 'FLAT ₹200 OFF<br>EXCLUSIVE ON EVENTIFY',
        eventName: 'Navratri Dandiya Mahotsav 2...',
        venue: 'Sunburn Union'
      },
      {
        id: 2,
        brand: 'BOHO Events',
        title: 'ELECTRONIC FEST 2025',
        location: 'SARJAPURA',
        date: '15 OCT - 17 OCT',
        features: 'INTERNATIONAL DJs | LIVE PERFORMANCES<br>FOOD COURT | MERCHANDISE STALLS',
        image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&q=80',
        discount: 'EARLY BIRD ₹300 OFF<br>LIMITED TIME OFFER',
        eventName: 'Electronic Music Festival 2025...',
        venue: 'BOHO Sarjapura'
      },
      {
        id: 3,
        brand: 'THE FIXX',
        title: 'COMEDY NIGHT SPECIAL',
        location: 'INDIRANAGAR',
        date: '25 OCT 2025',
        features: 'TOP COMEDIANS | STAND-UP SPECIALS<br>OPEN MIC | FOOD & BEVERAGES',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&q=80',
        discount: 'COMBO OFFER ₹150 OFF<br>INCLUDES DINNER',
        eventName: 'Laugh Out Loud Comedy Night...',
        venue: 'THE FIXX Indiranagar'
      },
      {
        id: 4,
        brand: 'Tesorio Events',
        title: 'BOLLYWOOD NIGHT',
        location: 'HSR LAYOUT',
        date: '02 NOV - 03 NOV',
        features: 'BOLLYWOOD HITS | DANCE COMPETITION<br>PHOTO BOOTH | PRIZE DISTRIBUTION',
        image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop&q=80',
        discount: 'GROUP DISCOUNT ₹500 OFF<br>FOR 4+ PEOPLE',
        eventName: 'Bollywood Dance Night 2025...',
        venue: 'Tesorio HSR'
      },
      {
        id: 5,
        brand: 'SkyDeck',
        title: 'ROOFTOP PARTY',
        location: 'KORAMANGALA',
        date: '08 NOV 2025',
        features: 'CITY VIEW | POOL PARTY | DJ SETS<br>COCKTAILS | BBQ SPECIALS',
        image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop&q=80',
        discount: 'HAPPY HOUR 50% OFF<br>ON DRINKS',
        eventName: 'Sky High Rooftop Party...',
        venue: 'SkyDeck Koramangala'
      }
    ]
  };

  // Professional rooftop party ticket offers
  ticketOffers = [
    {
      id: 1,
      brand: 'SkyDeck Premium',
      badge: 'EARLY BIRD',
      title: 'ROOFTOP PARTY 2025',
      location: 'KORAMANGALA',
      date: '08 NOV 2025',
      features: 'City View • Pool Party • DJ Sets<br>Cocktails • BBQ Specials',
      image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=400&h=300&fit=crop',
      discount: 'HAPPY HOUR<br>50% OFF DRINKS',
      eventName: 'Sky High Rooftop Party',
      venue: 'SkyDeck Koramangala'
    },
    {
      id: 2,
      brand: 'Urban Heights',
      badge: 'VIP ACCESS',
      title: 'CITY VIEW EXPERIENCE',
      location: 'INDIRANAGAR',
      date: '15 NOV 2025',
      features: 'Panoramic Views • Live DJ • Craft Cocktails<br>Gourmet BBQ • Infinity Pool',
      image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
      discount: 'VIP PACKAGE<br>₹500 OFF',
      eventName: 'Urban Heights Rooftop',
      venue: 'Urban Heights Lounge'
    },
    {
      id: 3,
      brand: 'Elevate Events',
      badge: 'LIMITED TIME',
      title: 'SUNSET ROOFTOP PARTY',
      location: 'HSR LAYOUT',
      date: '22 NOV 2025',
      features: 'Sunset Views • Pool Bar • Electronic Music<br>Signature Cocktails • Fire BBQ',
      image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=400&h=300&fit=crop',
      discount: 'SUNSET SPECIAL<br>₹300 OFF',
      eventName: 'Sunset Rooftop Experience',
      venue: 'Elevate Sky Lounge'
    },
    {
      id: 4,
      brand: 'Altitude Events',
      badge: 'PREMIUM',
      title: 'SKYLINE NIGHT PARTY',
      location: 'SARJAPURA',
      date: '29 NOV 2025',
      features: 'Skyline Views • Rooftop Pool • International DJs<br>Premium Bar • Gourmet Experience',
      image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=400&h=300&fit=crop',
      discount: 'PREMIUM DEAL<br>₹400 OFF',
      eventName: 'Skyline Night Experience',
      venue: 'Altitude Rooftop'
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
    { name: 'Mumbai', icon: '🏗️', landmark: 'Gateway of India' },
    { name: 'Delhi-NCR', icon: '🕌', landmark: 'Red Fort' },
    { name: 'Bengaluru', icon: '🌳', landmark: 'Lalbagh Botanical Garden' },
    { name: 'Hyderabad', icon: '🏰', landmark: 'Charminar' },
    { name: 'Ahmedabad', icon: '🕉️', landmark: 'Sabarmati Ashram' },
    { name: 'Chandigarh', icon: '✋', landmark: 'Open Hand Monument' },
    { name: 'Chennai', icon: '🛕', landmark: 'Kapaleeshwarar Temple' },
    { name: 'Pune', icon: '🏛️', landmark: 'Shaniwar Wada' },
    { name: 'Kolkata', icon: '🌉', landmark: 'Howrah Bridge' },
    { name: 'Kochi', icon: '⛵', landmark: 'Chinese Fishing Nets' }
  ];

  otherCities = [
    { name: 'Agra', icon: '🏰', landmark: 'Taj Mahal' },
    { name: 'Jaipur', icon: '🕌', landmark: 'Hawa Mahal' },
    { name: 'Udaipur', icon: '🏰', landmark: 'City Palace' },
    { name: 'Goa', icon: '🏖️', landmark: 'Basilica of Bom Jesus' },
    { name: 'Varanasi', icon: '🛕', landmark: 'Kashi Vishwanath Temple' },
    { name: 'Amritsar', icon: '🕉️', landmark: 'Golden Temple' },
    { name: 'Mysore', icon: '🏰', landmark: 'Mysore Palace' },
    { name: 'Ooty', icon: '🚂', landmark: 'Nilgiri Mountain Railway' },
    { name: 'Shimla', icon: '🏔️', landmark: 'The Ridge' },
    { name: 'Manali', icon: '⛰️', landmark: 'Rohtang Pass' },
    { name: 'Rishikesh', icon: '🕉️', landmark: 'Laxman Jhula' },
    { name: 'Darjeeling', icon: '🍃', landmark: 'Tiger Hill' },
    { name: 'Kodaikanal', icon: '🌊', landmark: 'Kodaikanal Lake' },
    { name: 'Munnar', icon: '🌿', landmark: 'Tea Gardens' },
    { name: 'Alleppey', icon: '🚤', landmark: 'Backwaters' },
    { name: 'Pondicherry', icon: '🏛️', landmark: 'French Quarter' },
    { name: 'Madurai', icon: '🛕', landmark: 'Meenakshi Temple' },
    { name: 'Tirupati', icon: '🛕', landmark: 'Tirumala Temple' },
    { name: 'Bhubaneswar', icon: '🛕', landmark: 'Lingaraja Temple' },
    { name: 'Guwahati', icon: '🕉️', landmark: 'Kamakhya Temple' }
  ];

  filteredOtherCities: any[] = [];

  // Real-time data properties
  realTimeEvents: RealTimeEventData[] = [];
  isRealTimeEnabled = false;
  realTimeLoading = false;
  realTimeError: string | null = null;

  // Slider properties
  currentSlide: number = 0;
  slideWidth: number = 320; // Width of each event card + margin
  cardsPerView: number = 4; // Number of cards visible at once
  maxSlides: number = 0;
  sliderDots: number[] = [];
  autoPlayInterval: any;

  constructor(
    private router: Router, 
    private apiService: ApiService, 
    private authService: AuthService, 
    private cdr: ChangeDetectorRef,
    private locationService: LocationService,
    private analyticsService: AnalyticsService,
    public notificationService: NotificationService,
    private paymentService: PaymentService,
    private realtimeDataService: RealtimeDataService,
    private websocketService: WebSocketService
  ) {}

  ngOnInit(): void {
    // Subscribe to location service
    this.subscriptions.push(
      this.locationService.selectedLocation$.subscribe(location => {
        this.selectedCity = location;
        // Load events for the current location
        this.loadEventsForLocation(location);
      })
    );

    this.subscriptions.push(
      this.locationService.isLocationLocked$.subscribe(isLocked => {
        this.isLocationLocked = isLocked;
      })
    );

    // Unlock location on landing page
    this.locationService.unlockLocation();
    
    // Load cities from API
    this.loadCities();
    
    // Auto-slide hero section every 6s
    this.intervalId = setInterval(() => {
      this.nextSlide();
    }, 6000);
    
    // Auto-slide popular events every 3s
    this.popularEventsInterval = setInterval(() => {
      this.nextPopularEvent();
    }, 3000);
    
    // Initialize ticket offers offset
    console.log('Ticket offers:', this.ticketOffers);
    this.updateOfferOffset();
    
    // Auto-slide ticket offers every 3s
    console.log('Setting up ticket offers auto-slide interval');
    this.ticketOffersInterval = setInterval(() => {
      this.nextTicketOffer();
    }, 3000);
    
    // Initialize filtered cities
    this.filterCities();
    
    // Load Hytix-like data
    this.loadEventTypes();
    this.loadOrganizers();
    this.loadFeaturedEvents();
    this.loadUpcomingEvents();
    this.loadDashboardMetrics();
    this.loadNotifications();
    this.setupRealTimeUpdates();
    this.initializeRealTimeData();
    
    // Initialize slider after a delay to ensure events are loaded
    setTimeout(() => {
      this.initializeSlider();
    }, 1000);
    
    // Handle window resize for responsive slider
    window.addEventListener('resize', () => {
      this.calculateSliderDimensions();
      this.generateSliderDots();
    });
  }


  loadCities(): void {
    this.citiesLoading = true;
    
    // Use default cities
    this.citiesLoading = false;
    this.filterCities();
  }


  ngOnDestroy(): void {
    // Unsubscribe from location service
    this.subscriptions.forEach(sub => sub.unsubscribe());
    
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
    if (this.popularEventsInterval) {
      clearInterval(this.popularEventsInterval);
    }
    if (this.ticketOffersInterval) {
      clearInterval(this.ticketOffersInterval);
    }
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
    const cityName = city.name || city;
    this.selectedCity = cityName;
    this.locationService.setLocation(cityName);
    this.closeCityModal();
    
    // Load events for the selected location
    this.loadEventsForLocation(cityName);
  }

  loadEventsForLocation(location: string): void {
    // Get events for the selected location
    const locationKey = this.getLocationKey(location);
    if (this.locationEvents[locationKey]) {
      this.popularEvents = this.locationEvents[locationKey];
      // Reload featured events with the new location data
      this.loadFeaturedEvents();
    } else {
      // Fallback to default events if location not found
      console.log(`No events found for location: ${location}`);
    }
  }

  getLocationKey(location: string): string {
    // Map location names to keys
    const locationMap: { [key: string]: string } = {
      'Delhi': 'Delhi',
      'Delhi-NCR': 'Delhi',
      'Mumbai': 'Mumbai',
      'Bangalore': 'Bangalore',
      'Bengaluru': 'Bangalore'
    };
    return locationMap[location] || 'Bangalore'; // Default to Bangalore
  }

  detectLocation(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you would reverse geocode the coordinates to get city name
          this.selectedCity = 'Bengaluru'; // Default for demo
          this.locationService.setLocation(this.selectedCity);
          this.closeCityModal();
        },
        (error) => {
          console.log('Location access denied');
          this.selectedCity = 'Bengaluru'; // Default for demo
          this.locationService.setLocation(this.selectedCity);
          this.closeCityModal();
        }
      );
    } else {
      this.selectedCity = 'Bengaluru'; // Default for demo
      this.locationService.setLocation(this.selectedCity);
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
        city.name.toLowerCase().includes(this.citySearchQuery.toLowerCase()) ||
        (city.landmark && city.landmark.toLowerCase().includes(this.citySearchQuery.toLowerCase()))
      );
      this.filteredOtherCities = [];
      for (let i = 0; i < filtered.length; i += 3) {
        this.filteredOtherCities.push(filtered.slice(i, i + 3));
      }
    }
  }



  // Authentication methods
  isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  // Popular events methods
  getCurrentPopularEvent(): any {
    return this.popularEvents[this.currentPopularEventIndex];
  }

  nextPopularEvent(): void {
    this.currentPopularEventIndex = (this.currentPopularEventIndex + 1) % this.popularEvents.length;
  }

  // Ticket offers methods
  nextTicketOffer(): void {
    this.currentOfferIndex = (this.currentOfferIndex + 1) % this.ticketOffers.length;
    console.log('Auto-sliding to offer index:', this.currentOfferIndex);
    this.updateOfferOffset();
  }

  goToOffer(index: number): void {
    this.currentOfferIndex = index;
    this.updateOfferOffset();
  }

  updateOfferOffset(): void {
    // Calculate offset based on offer height + gap
    const offerHeight = 560; // Height of each offer card (updated for larger design)
    const gap = 20; // Gap between offers
    this.currentOfferOffset = -(this.currentOfferIndex * (offerHeight + gap));
    console.log('Offer offset updated:', this.currentOfferOffset, 'Index:', this.currentOfferIndex);
    
    // Force change detection to ensure UI updates
    setTimeout(() => {
      // Trigger change detection
    }, 0);
  }

  navigateToDashboard(): void {
    this.router.navigate(['/user/dashboard']);
  }


  navigateToEvents(): void {
    this.router.navigate(['/user/event']);
  }

  navigateToGallery(): void {
    // Scroll to gallery section
    const galleryElement = document.getElementById('gallery');
    if (galleryElement) {
      galleryElement.scrollIntoView({ behavior: 'smooth' });
    }
  }

  navigateToLocation(): void {
    this.router.navigate(['/user/location']);
  }

  navigateToSupport(): void {
    // For now, just show an alert. In a real app, this would open a chat widget or support page
    alert('Live Support: Our support team is available 24/7. Please call +91 98765 43210 or email support@eventify.com');
  }

  // Category navigation and functionality
  navigateToCategory(category: any): void {
    const categoryName = category.name.toLowerCase();
    switch (categoryName) {
      case 'concert':
        this.router.navigate(['/user/category/concert']);
        break;
      case 'festival':
        this.router.navigate(['/user/category/festival']);
        break;
      case 'party':
        this.router.navigate(['/user/category/party']);
        break;
      default:
        this.router.navigate(['/user/event'], { 
          queryParams: { 
            category: categoryName,
            filter: 'category'
          } 
        });
    }
  }

  getCategoryGradient(index: number): string {
    const gradients = [
      'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
      'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    ];
    return gradients[index % gradients.length];
  }

  getCategoryEventCount(categoryName: string): number {
    // Mock data - in real app, this would come from API
    const eventCounts: { [key: string]: number } = {
      'Concert': 1250,
      'Conference': 890,
      'Workshop': 650,
      'Festival': 420,
      'Sports': 780,
      'Party': 950
    };
    return eventCounts[categoryName] || 0;
  }

  getCategoryPopularity(categoryName: string): number {
    // Mock data - in real app, this would be calculated from user engagement
    const popularity: { [key: string]: number } = {
      'Concert': 95,
      'Conference': 78,
      'Workshop': 82,
      'Festival': 88,
      'Sports': 85,
      'Party': 92
    };
    return popularity[categoryName] || 0;
  }

  getAvailabilityPercentage(event: any): number {
    const totalTickets = event.totalTickets || 500;
    const availableTickets = event.availableTickets || 250;
    return (availableTickets / totalTickets) * 100;
  }

  // Slider methods
  initializeSlider(): void {
    console.log('Initializing slider...');
    this.calculateSliderDimensions();
    this.generateSliderDots();
    this.startAutoPlay();
    console.log('Slider initialized. Current slide:', this.currentSlide, 'Max slides:', this.maxSlides);
  }

  calculateSliderDimensions(): void {
    const containerWidth = window.innerWidth;
    console.log('Container width:', containerWidth);
    if (containerWidth >= 1200) {
      this.cardsPerView = 4;
      this.slideWidth = 300;
    } else if (containerWidth >= 768) {
      this.cardsPerView = 3;
      this.slideWidth = 280;
    } else if (containerWidth >= 480) {
      this.cardsPerView = 2;
      this.slideWidth = 260;
    } else {
      this.cardsPerView = 1;
      this.slideWidth = 100;
    }
    
    this.maxSlides = Math.max(0, this.featuredEvents.length - this.cardsPerView);
    console.log('Cards per view:', this.cardsPerView, 'Slide width:', this.slideWidth, 'Max slides:', this.maxSlides, 'Events count:', this.featuredEvents.length);
  }

  generateSliderDots(): void {
    this.sliderDots = Array.from({ length: this.maxSlides + 1 }, (_, i) => i);
  }

  nextSlide(): void {
    console.log('Next slide clicked. Current:', this.currentSlide, 'Max:', this.maxSlides);
    console.log('Featured events length:', this.featuredEvents.length);
    if (this.currentSlide < this.maxSlides) {
      this.currentSlide++;
    } else {
      this.currentSlide = 0; // Loop back to start
    }
    console.log('New slide:', this.currentSlide);
    this.resetAutoPlay();
  }

  previousSlide(): void {
    console.log('Previous slide clicked. Current:', this.currentSlide, 'Max:', this.maxSlides);
    console.log('Featured events length:', this.featuredEvents.length);
    if (this.currentSlide > 0) {
      this.currentSlide--;
    } else {
      this.currentSlide = this.maxSlides; // Loop to end
    }
    console.log('New slide:', this.currentSlide);
    this.resetAutoPlay();
  }

  // Test method to verify button clicks
  testButtonClick(): void {
    console.log('Button click test - working!');
    alert('Button click is working!');
  }

  goToSlide(slideIndex: number): void {
    this.currentSlide = slideIndex;
    this.resetAutoPlay();
  }

  startAutoPlay(): void {
    this.autoPlayInterval = setInterval(() => {
      this.nextSlide();
    }, 5000); // Auto-advance every 5 seconds
  }

  stopAutoPlay(): void {
    if (this.autoPlayInterval) {
      clearInterval(this.autoPlayInterval);
      this.autoPlayInterval = null;
    }
  }

  resetAutoPlay(): void {
    this.stopAutoPlay();
    this.startAutoPlay();
  }

  onSliderMouseEnter(): void {
    this.stopAutoPlay();
  }

  onSliderMouseLeave(): void {
    this.startAutoPlay();
  }

  searchEvents(): void {
    this.router.navigate(['/user/booking'], { queryParams: { search: this.searchQuery } });
  }

  onSearchKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter') {
      this.searchEvents();
    }
  }

  // Add search query property
  searchQuery = '';

  private getCityIcon(cityName: string): string {
    const cityIcons: { [key: string]: string } = {
      'Mumbai': '🏗️',
      'Delhi-NCR': '🕌',
      'Bengaluru': '🌳',
      'Hyderabad': '🏰',
      'Ahmedabad': '🕉️',
      'Chandigarh': '✋',
      'Chennai': '🛕',
      'Pune': '🏛️',
      'Kolkata': '🌉',
      'Kochi': '⛵',
      'Agra': '🏰',
      'Jaipur': '🕌',
      'Udaipur': '🏰',
      'Goa': '🏖️',
      'Varanasi': '🛕',
      'Amritsar': '🕉️',
      'Mysore': '🏰',
      'Ooty': '🚂',
      'Shimla': '🏔️',
      'Manali': '⛰️',
      'Rishikesh': '🕉️',
      'Darjeeling': '🍃',
      'Kodaikanal': '🌊',
      'Munnar': '🌿',
      'Alleppey': '🚤',
      'Pondicherry': '🏛️',
      'Madurai': '🛕',
      'Tirupati': '🛕',
      'Bhubaneswar': '🛕',
      'Guwahati': '🕉️'
    };
    return cityIcons[cityName] || '🏙️';
  }

  private getCityLandmark(cityName: string): string {
    const cityLandmarks: { [key: string]: string } = {
      'Mumbai': 'Gateway of India',
      'Delhi-NCR': 'Red Fort',
      'Bengaluru': 'Lalbagh Botanical Garden',
      'Hyderabad': 'Charminar',
      'Ahmedabad': 'Sabarmati Ashram',
      'Chandigarh': 'Open Hand Monument',
      'Chennai': 'Kapaleeshwarar Temple',
      'Pune': 'Shaniwar Wada',
      'Kolkata': 'Howrah Bridge',
      'Kochi': 'Chinese Fishing Nets',
      'Agra': 'Taj Mahal',
      'Jaipur': 'Hawa Mahal',
      'Udaipur': 'City Palace',
      'Goa': 'Basilica of Bom Jesus',
      'Varanasi': 'Kashi Vishwanath Temple',
      'Amritsar': 'Golden Temple',
      'Mysore': 'Mysore Palace',
      'Ooty': 'Nilgiri Mountain Railway',
      'Shimla': 'The Ridge',
      'Manali': 'Rohtang Pass',
      'Rishikesh': 'Laxman Jhula',
      'Darjeeling': 'Tiger Hill',
      'Kodaikanal': 'Kodaikanal Lake',
      'Munnar': 'Tea Gardens',
      'Alleppey': 'Backwaters',
      'Pondicherry': 'French Quarter',
      'Madurai': 'Meenakshi Temple',
      'Tirupati': 'Tirumala Temple',
      'Bhubaneswar': 'Lingaraja Temple',
      'Guwahati': 'Kamakhya Temple'
    };
    return cityLandmarks[cityName] || 'Famous Landmark';
  }

  // Hytix-like enhanced methods
  loadEventTypes(): void {
    // Use default event types
    this.eventTypes = [
      { id: 1, name: 'Concert', icon: '🎵', color: '#FF6B6B', description: 'Live music performances', isTrending: true },
      { id: 2, name: 'Festival', icon: '🎪', color: '#96CEB4', description: 'Cultural and entertainment festivals', isTrending: true },
      { id: 3, name: 'Party', icon: '🎉', color: '#DDA0DD', description: 'Social and celebration events', isTrending: true }
    ];
  }

  loadOrganizers(): void {
    // Use default organizers
    this.organizers = [
      { id: 1, name: 'EventIfy', email: 'contact@eventify.com', phone: '+91-8147113798', website: 'www.eventify.com', logo: 'assets/logo.webp', description: 'Premier event management company', rating: 4.8, totalEvents: 150, verified: true },
      { id: 2, name: 'Sunburn Union', email: 'info@sunburnunion.com', phone: '+91-9876543210', website: 'www.sunburnunion.com', logo: 'assets/sunburn-logo.png', description: 'Music festival specialists', rating: 4.9, totalEvents: 75, verified: true },
      { id: 3, name: 'BOHO Events', email: 'hello@bohoevents.com', phone: '+91-8765432109', website: 'www.bohoevents.com', logo: 'assets/boho-logo.png', description: 'Creative event solutions', rating: 4.7, totalEvents: 120, verified: true }
    ];
  }

  loadFeaturedEvents(): void {
    this.apiService.getAllEvents().subscribe({
      next: (events) => {
        if (events && events.length > 0) {
          // Filter for active/published events and add images
          this.featuredEvents = events
            .filter(event => event.status === 'active' || event.status === 'published')
            .slice(0, 6)
            .map(event => ({
              ...event,
              image: this.getEventImageForLanding(event)
            }));
          console.log('Loaded real database events:', this.featuredEvents.length);
        } else {
          // Fallback to local events
          this.loadLocalFeaturedEvents();
        }
        // Reinitialize slider after events are loaded
        setTimeout(() => {
          this.calculateSliderDimensions();
          this.generateSliderDots();
        }, 100);
      },
      error: (error) => {
        console.error('Error loading database events:', error);
        // Fallback to local events
        this.loadLocalFeaturedEvents();
      }
    });
  }

  getEventImageForLanding(event: EventModel): string {
    // If event already has a banner URL, use it
    if (event.bannerUrl) {
      return event.bannerUrl;
    }
    
    // Generate image based on event category and title
    const categoryImages: { [key: string]: string } = {
      'Cultural': 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80',
      'Festival': 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=400&h=300&fit=crop&q=80',
      'Electronic': 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop&q=80',
      'Traditional': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&q=80',
      'Modern': 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&h=300&fit=crop&q=80'
    };
    
    // Use category-based image or default
    return categoryImages[event.category || ''] || 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&q=80';
  }

  private loadLocalFeaturedEvents(): void {
    this.apiService.getAllEvents().subscribe({
      next: (events) => {
        this.featuredEvents = events
          .filter(event => event.status === 'published')
          .slice(0, 6)
          .map(event => ({
            ...event,
            image: this.getEventImageForLanding(event)
          }));
        // Reinitialize slider after events are loaded
        setTimeout(() => {
          this.calculateSliderDimensions();
          this.generateSliderDots();
        }, 100);
      },
      error: (error) => {
        console.error('Error loading local featured events:', error);
        // Use current popularEvents (location-based)
        this.featuredEvents = this.popularEvents.map(event => ({
          id: event.id,
          title: event.title,
          description: event.features,
          startTime: event.date,
          endTime: event.date,
          venue: { name: event.venue, city: event.location },
          status: 'published',
          image: event.image,
          pricing: { basePrice: 500, currency: 'INR' },
          capacity: 1000,
          soldTickets: 750,
          availableTickets: 250,
          organizer: { 
            id: 1,
            name: event.brand, 
            email: 'contact@eventify.com',
            verified: true 
          },
          eventType: { name: 'Party', color: '#DDA0DD' },
          views: Math.floor(Math.random() * 1000),
          likes: Math.floor(Math.random() * 500),
          shares: Math.floor(Math.random() * 100)
        }));
        // Reinitialize slider after mock events are loaded
        setTimeout(() => {
          this.calculateSliderDimensions();
          this.generateSliderDots();
        }, 100);
      }
    });
  }


  loadUpcomingEvents(): void {
    this.apiService.getAllEvents().subscribe({
      next: (events) => {
        // Filter for active events and take next 6 as upcoming
        this.upcomingEvents = events.filter(event => event.status === 'active').slice(6, 12);
      },
      error: (error) => {
        console.error('Error loading upcoming events:', error);
        // Mock data for demo
        this.upcomingEvents = this.featuredEvents.slice(0, 3);
      }
    });
  }

  loadDashboardMetrics(): void {
    this.analyticsService.getDashboardMetrics().subscribe({
      next: (metrics) => {
        this.dashboardMetrics = metrics;
      },
      error: (error) => {
        console.error('Error loading dashboard metrics:', error);
        // Mock data for demo
        this.dashboardMetrics = {
          totalEvents: 150,
          totalBookings: 5000,
          totalRevenue: 2500000,
          totalUsers: 1200,
          activeEvents: 25,
          conversionRate: 12.5,
          averageOrderValue: 500,
          refundRate: 2.1,
          customerSatisfaction: 4.8,
          monthlyGrowth: 15.2
        };
      }
    });
  }

  loadNotifications(): void {
    this.notificationService.getAllNotifications().subscribe({
      next: (notifications) => {
        this.notifications = notifications;
        this.unreadNotificationCount = notifications.filter(n => !n.isRead).length;
      },
      error: (error) => {
        console.error('Error loading notifications:', error);
        // Mock data for demo
        this.notifications = [
          {
            id: 1,
            title: 'New Event Added',
            message: 'DANDIYA 2025 has been added to your city',
            isRead: false,
            createdAt: new Date().toISOString(),
            type: { category: 'event' }
          },
          {
            id: 2,
            title: 'Booking Confirmed',
            message: 'Your booking for Electronic Fest 2025 is confirmed',
            isRead: false,
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            type: { category: 'booking' }
          }
        ];
        this.unreadNotificationCount = this.notifications.filter(n => !n.isRead).length;
      }
    });
  }

  setupRealTimeUpdates(): void {
    // Set up real-time updates for analytics and notifications
    this.analyticsService.startRealTimeUpdates();
    this.notificationService.refreshNotifications();
  }

  // Enhanced search functionality
  onSearchInput(event: any): void {
    const query = event.target.value;
    if (query.length > 2) {
      this.searchSuggestions = this.getSearchSuggestions(query);
      this.showSearchSuggestions = true;
    } else {
      this.showSearchSuggestions = false;
    }
  }

  getSearchSuggestions(query: string): string[] {
    const allSuggestions = [
      ...this.eventTypes.map(type => type.name),
      ...this.organizers.map(org => org.name),
      ...this.featuredEvents.map(event => event.title),
      'Concert', 'Conference', 'Workshop', 'Festival', 'Sports', 'Party',
      'Music', 'Dance', 'Comedy', 'Food', 'Art', 'Technology'
    ];
    
    return allSuggestions
      .filter(suggestion => suggestion.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 5);
  }

  selectSuggestion(suggestion: string): void {
    this.searchQuery = suggestion;
    this.showSearchSuggestions = false;
    this.searchEvents();
  }

  hideSearchSuggestions(): void {
    setTimeout(() => {
      this.showSearchSuggestions = false;
    }, 200);
  }

  // Enhanced filtering
  applyFilters(): void {
    this.filtersApplied = true;
    // Apply filters to events
    this.loadFeaturedEvents();
  }

  clearFilters(): void {
    this.selectedEventType = '';
    this.selectedOrganizer = '';
    this.priceRange = { min: 0, max: 10000 };
    this.dateRange = { start: '', end: '' };
    this.sortBy = 'popularity';
    this.filtersApplied = false;
    this.loadFeaturedEvents();
  }

  // Social sharing
  shareEvent(event: any, platform: string): void {
    console.log(`Event shared on ${platform}:`, event.title);
    // Show success message
  }

  // Event interaction
  likeEvent(event: any): void {
    // Toggle like status
    event.isLiked = !event.isLiked;
    event.likes = event.isLiked ? (event.likes || 0) + 1 : Math.max(0, (event.likes || 0) - 1);
  }

  bookmarkEvent(event: any): void {
    // Toggle bookmark status
    event.isBookmarked = !event.isBookmarked;
  }

  // Event status helpers with null safety
  getEventStatusColor(status: string | undefined): string {
    if (!status) return '#9E9E9E';
    const colors: { [key: string]: string } = {
      'published': '#4CAF50',
      'draft': '#FF9800',
      'cancelled': '#F44336',
      'sold_out': '#9E9E9E',
      'upcoming': '#2196F3'
    };
    return colors[status] || '#9E9E9E';
  }

  getEventStatusIcon(status: string | undefined): string {
    if (!status) return '❓';
    const icons: { [key: string]: string } = {
      'published': '✅',
      'draft': '📝',
      'cancelled': '❌',
      'sold_out': '🔒',
      'upcoming': '⏰'
    };
    return icons[status] || '❓';
  }

  // Notification management
  markNotificationAsRead(notificationId: number): void {
    this.notificationService.markNotificationAsRead(notificationId).subscribe({
      next: () => {
        const notification = this.notifications.find(n => n.id === notificationId);
        if (notification) {
          notification.isRead = true;
          this.unreadNotificationCount = Math.max(0, this.unreadNotificationCount - 1);
        }
      },
      error: (error) => {
        console.error('Error marking notification as read:', error);
      }
    });
  }

  // Analytics helpers
  formatCurrency(amount: number): string {
    return this.paymentService.formatCurrency(amount);
  }

  formatNumber(value: number): string {
    return this.analyticsService.formatNumber(value);
  }

  formatPercentage(value: number): string {
    return this.analyticsService.formatPercentage(value);
  }


  // Time formatting
  formatEventTime(dateTime: string): string {
    if (!dateTime) return 'TBD';
    
    try {
      const date = new Date(dateTime);
      
      // Check if date is valid
      if (isNaN(date.getTime())) {
        return 'TBD';
      }
      
      return date.toLocaleDateString('en-IN', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (error) {
      console.error('Error formatting date:', error);
      return 'TBD';
    }
  }

  getRelativeTime(dateTime: string): string {
    const date = new Date(dateTime);
    const now = new Date();
    const diffInHours = Math.floor((date.getTime() - now.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Starting soon';
    if (diffInHours < 24) return `In ${diffInHours} hours`;
    if (diffInHours < 168) return `In ${Math.floor(diffInHours / 24)} days`;
    return date.toLocaleDateString();
  }

  // Additional methods for new features
  markAllAsRead(): void {
    this.notificationService.markAllNotificationsAsRead(1).subscribe({
      next: () => {
        this.notifications.forEach(notification => notification.isRead = true);
        this.unreadNotificationCount = 0;
      },
      error: (error) => {
        console.error('Error marking all notifications as read:', error);
      }
    });
  }

  // Real-time data methods
  initializeRealTimeData(): void {
    this.isRealTimeEnabled = false; // Disable real-time for now
    
    if (this.isRealTimeEnabled) {
      // Subscribe to real-time events
      this.subscriptions.push(
        this.realtimeDataService.events$.subscribe(events => {
          this.realTimeEvents = events;
          this.cdr.detectChanges();
        })
      );

      // Subscribe to loading state
      this.subscriptions.push(
        this.realtimeDataService.loading$.subscribe(loading => {
          this.realTimeLoading = loading;
          this.cdr.detectChanges();
        })
      );

      // Subscribe to error state
      this.subscriptions.push(
        this.realtimeDataService.error$.subscribe(error => {
          this.realTimeError = error;
          this.cdr.detectChanges();
        })
      );

      // Load initial real-time events
      this.loadRealTimeEvents();
    }
  }

  loadRealTimeEvents(): void {
    if (!this.isRealTimeEnabled) return;

    this.realTimeLoading = true;
    this.realTimeError = null;

    const searchParams = {
      query: this.searchQuery || '',
      location: this.selectedCity || 'Bengaluru',
      category: this.selectedEventType || '',
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(), // Next 30 days
      limit: 20
    };

    this.subscriptions.push(
      this.realtimeDataService.searchAllEvents(searchParams).subscribe({
        next: (events) => {
          this.realTimeEvents = events;
          this.realTimeLoading = false;
          this.cdr.detectChanges();
        },
        error: (error) => {
          this.realTimeError = error.message || 'Failed to load real-time events';
          this.realTimeLoading = false;
          this.cdr.detectChanges();
        }
      })
    );
  }

  searchRealTimeEvents(): void {
    if (!this.isRealTimeEnabled) return;

    this.realTimeLoading = true;
    this.realTimeError = null;

    const searchParams = {
      query: this.searchQuery || '',
      location: this.selectedCity || 'Bengaluru',
      category: this.selectedEventType || '',
      startDate: this.dateRange?.start || new Date().toISOString(),
      endDate: this.dateRange?.end ? new Date(this.dateRange.end).toISOString() : new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
      priceMin: this.priceRange?.min,
      priceMax: this.priceRange?.max,
      sortBy: (this.sortBy as 'relevance' | 'date' | 'price' | 'distance') || 'relevance',
      limit: 20
    };

    this.subscriptions.push(
      this.realtimeDataService.searchAllEvents(searchParams).subscribe({
        next: (events) => {
          this.realTimeEvents = events;
          this.realTimeLoading = false;
          this.cdr.detectChanges();
        },
        error: (error) => {
          this.realTimeError = error.message || 'Failed to search real-time events';
          this.realTimeLoading = false;
          this.cdr.detectChanges();
        }
      })
    );
  }

  toggleRealTimeUpdates(): void {
    this.isRealTimeEnabled = !this.isRealTimeEnabled;
    
    if (this.isRealTimeEnabled) {
      this.initializeRealTimeData();
    } else {
      this.realTimeEvents = [];
      this.realTimeLoading = false;
      this.realTimeError = null;
    }
  }

  getRealTimeEventStatus(event: RealTimeEventData): string {
    const now = new Date();
    const startTime = new Date(event.startTime);
    const endTime = new Date(event.endTime);

    if (now < startTime) {
      return 'upcoming';
    } else if (now >= startTime && now <= endTime) {
      return 'live';
    } else {
      return 'ended';
    }
  }

  getRealTimeEventStatusColor(event: RealTimeEventData): string {
    const status = this.getRealTimeEventStatus(event);
    switch (status) {
      case 'upcoming': return '#007bff';
      case 'live': return '#28a745';
      case 'ended': return '#6c757d';
      default: return '#6c757d';
    }
  }

  getRealTimeEventStatusText(event: RealTimeEventData): string {
    const status = this.getRealTimeEventStatus(event);
    switch (status) {
      case 'upcoming': return 'Upcoming';
      case 'live': return 'Live Now';
      case 'ended': return 'Ended';
      default: return 'Unknown';
    }
  }

  formatRealTimePrice(event: RealTimeEventData): string {
    if (event.price.min === event.price.max) {
      return `${event.price.currency} ${event.price.min}`;
    }
    return `${event.price.currency} ${event.price.min} - ${event.price.max}`;
  }

  bookEvent(event: any): void {
    this.router.navigate(['/user/booking'], {
      queryParams: {
        eventId: event.id,
        eventTitle: event.title
      }
    });
  }
}
