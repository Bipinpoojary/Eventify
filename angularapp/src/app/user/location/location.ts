import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface City {
  name: string;
  icon: string;
  description: string;
  landmark?: string;
  eventCount: number;
  venueCount: number;
}

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './location.html',
  styleUrls: ['./location.css']
})
export class Location implements OnInit {
  searchQuery = '';
  selectedCity = 'Bengaluru';
  citiesLoading = false;
  currentLocation: City | null = null;

  popularCities: City[] = [
    {
      name: 'Mumbai',
      icon: '',
      description: 'The City of Dreams',
      eventCount: 312,
      venueCount: 156
    },
    {
      name: 'Delhi-NCR',
      icon: '',
      description: 'Capital of India',
      eventCount: 298,
      venueCount: 134
    },
    {
      name: 'Bengaluru',
      icon: '',
      description: 'The Garden City of India',
      eventCount: 245,
      venueCount: 89
    },
    {
      name: 'Hyderabad',
      icon: '',
      description: 'City of Pearls',
      eventCount: 189,
      venueCount: 67
    },
    {
      name: 'Chandigarh',
      icon: '',
      description: 'The City Beautiful',
      eventCount: 98,
      venueCount: 34
    },
    {
      name: 'Ahmedabad',
      icon: '',
      description: 'Manchester of India',
      eventCount: 156,
      venueCount: 45
    },
    {
      name: 'Pune',
      icon: '',
      description: 'Oxford of the East',
      eventCount: 134,
      venueCount: 38
    },
    {
      name: 'Chennai',
      icon: '',
      description: 'Cultural Capital of South',
      eventCount: 156,
      venueCount: 45
    },
    {
      name: 'Kolkata',
      icon: '',
      description: 'City of Joy',
      eventCount: 98,
      venueCount: 34
    },
    {
      name: 'Kochi',
      icon: '',
      description: 'Queen of Arabian Sea',
      eventCount: 67,
      venueCount: 23
    }
  ];

  otherCities: City[] = [
    { name: 'Aalo', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Abohar', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Abu Road', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Achampet', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Acharapakkam', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Addanki', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Adilabad', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Adimali', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Adipur', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Adoni', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Agar Malwa', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Agartala', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Agiripalli', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Agra', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Ahilyanagar (Ahmednagar)', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Ahmedgarh', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Ahore', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Aizawl', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Ajmer', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Akaltara', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Akbarpur', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Akividu', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Akluj', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Akola', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Akot', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Alakode', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Alangudi', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Alangulam', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Alappuzha', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Alathur', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Alibaug', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Aligarh', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Alipurduar', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Allagadda', icon: '', description: '', eventCount: 0, venueCount: 0 },
    { name: 'Almora', icon: '', description: '', eventCount: 0, venueCount: 0 }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // Load current selected city from localStorage
    const savedCity = localStorage.getItem('selectedCity');
    if (savedCity) {
      this.selectedCity = savedCity;
    }
    
    this.detectCurrentLocation();
  }

  detectCurrentLocation(): void {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // In a real app, you would reverse geocode the coordinates
          // For now, we'll simulate a detected location
          this.currentLocation = {
            name: 'Bengaluru',
            icon: '',
            description: 'Detected from your location',
            eventCount: 245,
            venueCount: 89
          };
        },
        (error) => {
          console.log('Location detection failed:', error);
        }
      );
    }
  }

  onSearchChange(): void {
    // Filter both popular and other cities based on search query
    if (this.searchQuery.trim() === '') {
      return;
    }
    
    const query = this.searchQuery.toLowerCase();
    this.popularCities = this.popularCities.filter(city =>
      city.name.toLowerCase().includes(query)
    );
    this.otherCities = this.otherCities.filter(city =>
      city.name.toLowerCase().includes(query)
    );
  }

  selectCity(city: City): void {
    this.selectedCity = city.name;
    // Save selected city to localStorage
    localStorage.setItem('selectedCity', city.name);
    console.log('Selected city:', city.name);
    this.router.navigate(['/user']);
  }

  useCurrentLocation(): void {
    if (this.currentLocation) {
      this.selectCity(this.currentLocation);
    }
  }


  navigateToHome(): void {
    this.router.navigate(['/user']);
  }
}
