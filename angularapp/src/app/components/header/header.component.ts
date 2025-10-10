import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LocationService } from '../../service/location.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  searchQuery: string = '';
  selectedLocation: string = 'Chandigarh';
  isLocationLocked: boolean = false;
  isMobileMenuOpen: boolean = false;
  availableLocations: string[] = [];
  
  private subscriptions: Subscription[] = [];

  constructor(
    private router: Router,
    private locationService: LocationService
  ) {}

  ngOnInit(): void {
    // Subscribe to location changes
    this.subscriptions.push(
      this.locationService.selectedLocation$.subscribe(location => {
        console.log('Header: Location changed to', location);
        this.selectedLocation = location;
      })
    );

    this.subscriptions.push(
      this.locationService.isLocationLocked$.subscribe(isLocked => {
        console.log('Header: Location locked status changed to', isLocked);
        this.isLocationLocked = isLocked;
      })
    );

    // Get available locations
    this.availableLocations = this.locationService.getAvailableLocations();
    console.log('Header: Available locations', this.availableLocations);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  navigateToHome(): void {
    this.router.navigate(['/user']);
  }

  navigateToBookings(): void {
    this.router.navigate(['/user/booking']);
  }

  navigateToEvents(): void {
    this.router.navigate(['/user/event']);
  }

  navigateToGallery(): void {
    // Add gallery route when available
    console.log('Navigate to Gallery');
  }

  onSearchSubmit(): void {
    if (this.searchQuery.trim()) {
      // Implement search functionality
      console.log('Searching for:', this.searchQuery);
    }
  }

  onLocationChange(): void {
    // Only allow location change if not locked
    if (!this.isLocationLocked) {
      this.locationService.setLocation(this.selectedLocation);
    }
  }

  navigateToLandingToChangeLocation(): void {
    // Navigate to landing page to change location
    this.router.navigate(['/user']);
  }

  buyTickets(): void {
    this.router.navigate(['/user/booking']);
  }

  login(): void {
    this.router.navigate(['/user/user-login']);
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.isMobileMenuOpen = false;
  }
}
