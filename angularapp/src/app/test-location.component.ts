import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocationService } from './service/location.service';

@Component({
  selector: 'app-test-location',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding: 20px; background: white; color: black;">
      <h2>Location Service Test</h2>
      <p>Current Location: {{ currentLocation }}</p>
      <p>Is Locked: {{ isLocked }}</p>
      <button (click)="setLocation('Mumbai')">Set to Mumbai</button>
      <button (click)="setLocation('Delhi')">Set to Delhi</button>
      <button (click)="clearLocation()">Clear Location</button>
      <button (click)="unlockLocation()">Unlock Location</button>
    </div>
  `
})
export class TestLocationComponent implements OnInit {
  currentLocation = '';
  isLocked = false;

  constructor(private locationService: LocationService) {}

  ngOnInit(): void {
    this.locationService.selectedLocation$.subscribe(location => {
      this.currentLocation = location;
    });

    this.locationService.isLocationLocked$.subscribe(locked => {
      this.isLocked = locked;
    });
  }

  setLocation(location: string): void {
    this.locationService.setLocation(location);
  }

  clearLocation(): void {
    this.locationService.clearLocation();
  }

  unlockLocation(): void {
    this.locationService.unlockLocation();
  }
}

