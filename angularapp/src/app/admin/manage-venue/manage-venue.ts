import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { Venue } from '../../model/venue.model';

@Component({
  selector: 'app-manage-venue',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './manage-venue.html',
  styleUrls: ['./manage-venue.css']
})
export class ManageVenueComponent implements OnInit {
  venues: Venue[] = [];
  filteredVenues: Venue[] = [];
  searchQuery = '';
  // Status/Type may not exist on backend; keep filters minimal
  selectedCity = 'All';
  cities: string[] = ['All'];
  
  // Modal properties
  showCreateModal = false;
  editingVenue: Venue | null = null;
  newAmenity = '';
  venueForm: Partial<Venue> = {
    name: '',
    addressLine1: '',
    city: '',
    state: '',
    pincode: '',
    capacity: 0,
    description: '',
    imageUrl: '',
    amenities: []
  };

  constructor(private router: Router, private api: ApiService) {}

  ngOnInit(): void {
    this.loadVenues();
  }

  loadVenues(): void {
    this.api.getAllVenues().subscribe({
      next: (v) => {
        this.venues = v || [];
        this.filteredVenues = [...this.venues];
        const citySet = new Set<string>(this.venues.map(x => x.city || '').filter(Boolean) as string[]);
        this.cities = ['All', ...Array.from(citySet)];
      },
      error: () => {
        this.venues = [];
        this.filteredVenues = [];
      }
    });
  }

  goBack(): void {
    this.router.navigate(['/admin/dashboard']);
  }

  navigateToHome(): void {
    this.router.navigate(['/user']);
  }

  createVenue(): void {
    this.showCreateModal = true;
    this.editingVenue = null;
    this.venueForm = {
      name: '',
      addressLine1: '',
      city: '',
      state: '',
      pincode: '',
      capacity: 0,
      description: '',
      imageUrl: '',
      amenities: []
    };
  }

  editVenue(venueId: number | undefined): void {
    const venue = this.venues.find(v => v.id === venueId);
    if (!venue) return;
    this.showCreateModal = true;
    this.editingVenue = venue;
    this.venueForm = {
      name: venue.name,
      addressLine1: venue.addressLine1,
      city: venue.city,
      state: venue.state,
      pincode: venue.pincode,
      capacity: venue.capacity,
      description: venue.description,
      imageUrl: venue.imageUrl,
      amenities: venue.amenities || []
    };
  }

  saveVenue(): void {
    const payload: Venue = {
      id: this.editingVenue?.id,
      name: this.venueForm.name || '',
      addressLine1: this.venueForm.addressLine1,
      city: this.venueForm.city,
      state: this.venueForm.state,
      pincode: this.venueForm.pincode,
      capacity: this.venueForm.capacity,
      description: this.venueForm.description,
      imageUrl: this.venueForm.imageUrl,
      amenities: this.venueForm.amenities
    };

    const req$ = payload.id ? this.api.updateVenue(payload.id, payload) : this.api.createVenue(payload);
    req$.subscribe({
      next: () => {
        this.closeModal();
        this.loadVenues();
      },
      error: () => {}
    });
  }

  closeModal(): void {
    this.showCreateModal = false;
    this.editingVenue = null;
    this.venueForm = {
      name: '',
      addressLine1: '',
      city: '',
      state: '',
      pincode: '',
      capacity: 0,
      description: '',
      imageUrl: '',
      amenities: []
    };
  }

  addAmenity(): void {
    if (this.newAmenity.trim()) {
      if (!this.venueForm.amenities) {
        this.venueForm.amenities = [];
      }
      this.venueForm.amenities.push(this.newAmenity.trim());
      this.newAmenity = '';
    }
  }

  removeAmenity(index: number): void {
    if (this.venueForm.amenities) {
      this.venueForm.amenities.splice(index, 1);
    }
  }

  deleteVenue(venueId: number | undefined): void {
    if (!venueId) return;
    if (confirm('Are you sure you want to delete this venue?')) {
      this.api.deleteVenue(venueId).subscribe({
        next: () => this.loadVenues(),
        error: () => {}
      });
    }
  }

  toggleVenueStatus(venueId: number | undefined): void {
    if (!venueId) return;
    const venue = this.venues.find(v => v.id === venueId);
    if (!venue) return;
    
    // Since status is not in the current Venue model, we'll just reload venues
    // In a real implementation, you'd add a status field to the Venue model
    console.log('Toggle venue status:', venueId);
    this.loadVenues();
  }

  // Status not persisted in current model; omitting toggle

  filterVenues(): void {
    const q = this.searchQuery.toLowerCase();
    this.filteredVenues = this.venues.filter(venue => {
      const address = `${venue.addressLine1 || ''} ${venue.city || ''} ${venue.state || ''}`.toLowerCase();
      const matchesSearch = (venue.name || '').toLowerCase().includes(q) || address.includes(q);
      const matchesCity = this.selectedCity === 'All' || venue.city === this.selectedCity;
      return matchesSearch && matchesCity;
    });
  }

  onSearchChange(): void {
    this.filterVenues();
  }

  onCityChange(): void { this.filterVenues(); }

  // Status/Type badges removed as they are not persisted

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
}