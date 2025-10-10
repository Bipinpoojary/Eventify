import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private selectedLocationSubject = new BehaviorSubject<string>('Delhi');
  private isLocationLockedSubject = new BehaviorSubject<boolean>(false);
  
  public selectedLocation$: Observable<string> = this.selectedLocationSubject.asObservable();
  public isLocationLocked$: Observable<boolean> = this.isLocationLockedSubject.asObservable();

  constructor() {
    console.log('LocationService: Constructor called');
    // Load saved location from localStorage on service initialization
    this.loadLocationFromStorage();
    console.log('LocationService: Initial state - Location:', this.selectedLocationSubject.value, 'Locked:', this.isLocationLockedSubject.value);
  }

  /**
   * Set the selected location and lock it
   * This should only be called from the landing page
   */
  setLocation(location: string): void {
    console.log('LocationService: Setting location to', location);
    this.selectedLocationSubject.next(location);
    this.isLocationLockedSubject.next(true);
    this.saveLocationToStorage(location);
    console.log('LocationService: Location locked and saved');
  }

  /**
   * Get the current selected location
   */
  getCurrentLocation(): string {
    return this.selectedLocationSubject.value;
  }

  /**
   * Check if location is locked
   */
  isLocationLocked(): boolean {
    return this.isLocationLockedSubject.value;
  }

  /**
   * Unlock location (only for landing page)
   */
  unlockLocation(): void {
    this.isLocationLockedSubject.next(false);
  }

  /**
   * Lock location (only for landing page)
   */
  lockLocation(): void {
    this.isLocationLockedSubject.next(true);
  }

  /**
   * Save location to localStorage
   */
  private saveLocationToStorage(location: string): void {
    localStorage.setItem('selectedLocation', location);
    localStorage.setItem('isLocationLocked', 'true');
  }

  /**
   * Load location from localStorage
   */
  private loadLocationFromStorage(): void {
    const savedLocation = localStorage.getItem('selectedLocation');
    const isLocked = localStorage.getItem('isLocationLocked') === 'true';
    
    console.log('LocationService: Loading from storage - Location:', savedLocation, 'Locked:', isLocked);
    
    if (savedLocation) {
      this.selectedLocationSubject.next(savedLocation);
    }
    
    if (isLocked) {
      this.isLocationLockedSubject.next(true);
    }
  }

  /**
   * Clear location data (for logout or reset)
   */
  clearLocation(): void {
    localStorage.removeItem('selectedLocation');
    localStorage.removeItem('isLocationLocked');
    this.selectedLocationSubject.next('Delhi');
    this.isLocationLockedSubject.next(false);
  }

  /**
   * Get available locations
   */
  getAvailableLocations(): string[] {
    return [
      'Delhi-NCR',
      'Mumbai',
      'Bangalore',
      'Pune',
      'Chennai',
      'Kolkata',
      'Hyderabad',
      'Ahmedabad',
      'Jaipur',
      'Chandigarh'
    ];
  }
}
