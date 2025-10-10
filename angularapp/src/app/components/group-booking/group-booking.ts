import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { AuthService } from '../../service/auth.service';

interface GroupMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  ticketType: string;
  price: number;
  status: 'pending' | 'confirmed' | 'cancelled';
}

interface GroupBooking {
  id: string;
  eventId: number;
  organizerId: number;
  groupName: string;
  members: GroupMember[];
  totalAmount: number;
  discount: number;
  finalAmount: number;
  status: 'draft' | 'pending' | 'confirmed' | 'cancelled';
  createdAt: string;
  expiresAt: string;
}

@Component({
  selector: 'app-group-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './group-booking.html',
  styleUrls: ['./group-booking.css']
})
export class GroupBookingComponent implements OnInit {
  @Input() eventId!: number;
  @Input() eventTitle: string = 'Event';
  @Input() ticketTypes: any[] = [];
  
  groupBooking: GroupBooking = {
    id: '',
    eventId: this.eventId,
    organizerId: 0,
    groupName: '',
    members: [],
    totalAmount: 0,
    discount: 0,
    finalAmount: 0,
    status: 'draft',
    createdAt: '',
    expiresAt: ''
  };
  
  newMember: GroupMember = {
    id: '',
    name: '',
    email: '',
    phone: '',
    ticketType: '',
    price: 0,
    status: 'pending'
  };
  
  showAddMemberForm = false;
  loading = false;
  error = '';
  success = '';
  currentStep = 1;
  totalSteps = 4;

  constructor(
    private apiService: ApiService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.initializeGroupBooking();
    this.loadTicketTypes();
  }

  private initializeGroupBooking(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.groupBooking.organizerId = currentUser.id!;
    }
    
    this.groupBooking.id = 'group_' + Date.now();
    this.groupBooking.createdAt = new Date().toISOString();
    this.groupBooking.expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(); // 24 hours
  }

  private loadTicketTypes(): void {
    // In a real app, this would come from the API
    this.ticketTypes = [
      { id: 1, type: 'General Admission', price: 299, available: 100 },
      { id: 2, type: 'VIP', price: 599, available: 50 },
      { id: 3, type: 'Premium', price: 999, available: 25 }
    ];
  }

  addMember(): void {
    if (!this.newMember.name || !this.newMember.email || !this.newMember.ticketType) {
      this.error = 'Please fill in all required fields';
      return;
    }

    const ticketType = this.ticketTypes.find(t => t.type === this.newMember.ticketType);
    if (ticketType) {
      this.newMember.price = ticketType.price;
      this.newMember.id = 'member_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
      
      this.groupBooking.members.push({ ...this.newMember });
      this.newMember = {
        id: '',
        name: '',
        email: '',
        phone: '',
        ticketType: '',
        price: 0,
        status: 'pending'
      };
      
      this.showAddMemberForm = false;
      this.calculateTotal();
      this.error = '';
    }
  }

  removeMember(memberId: string): void {
    this.groupBooking.members = this.groupBooking.members.filter(m => m.id !== memberId);
    this.calculateTotal();
  }

  updateMemberTicketType(member: GroupMember, ticketType: string): void {
    const ticket = this.ticketTypes.find(t => t.type === ticketType);
    if (ticket) {
      member.ticketType = ticketType;
      member.price = ticket.price;
      this.calculateTotal();
    }
  }

  private calculateTotal(): void {
    this.groupBooking.totalAmount = this.groupBooking.members.reduce((sum, member) => sum + member.price, 0);
    
    // Apply group discounts
    const memberCount = this.groupBooking.members.length;
    if (memberCount >= 10) {
      this.groupBooking.discount = this.groupBooking.totalAmount * 0.15; // 15% off for 10+ people
    } else if (memberCount >= 5) {
      this.groupBooking.discount = this.groupBooking.totalAmount * 0.10; // 10% off for 5+ people
    } else if (memberCount >= 3) {
      this.groupBooking.discount = this.groupBooking.totalAmount * 0.05; // 5% off for 3+ people
    } else {
      this.groupBooking.discount = 0;
    }
    
    this.groupBooking.finalAmount = this.groupBooking.totalAmount - this.groupBooking.discount;
  }

  nextStep(): void {
    if (this.currentStep < this.totalSteps) {
      this.currentStep++;
    }
  }

  previousStep(): void {
    if (this.currentStep > 1) {
      this.currentStep--;
    }
  }

  goToStep(step: number): void {
    if (step >= 1 && step <= this.totalSteps) {
      this.currentStep = step;
    }
  }

  submitGroupBooking(): void {
    if (!this.groupBooking.groupName.trim()) {
      this.error = 'Please enter a group name';
      return;
    }

    if (this.groupBooking.members.length < 2) {
      this.error = 'Group booking requires at least 2 members';
      return;
    }

    this.loading = true;
    this.error = '';

    // Simulate API call
    setTimeout(() => {
      this.groupBooking.status = 'pending';
      this.loading = false;
      this.success = 'Group booking submitted successfully! You will receive a confirmation email shortly.';
      
      // Reset form after successful submission
      setTimeout(() => {
        this.resetForm();
      }, 3000);
    }, 2000);
  }

  private resetForm(): void {
    this.groupBooking = {
      id: '',
      eventId: this.eventId,
      organizerId: this.groupBooking.organizerId,
      groupName: '',
      members: [],
      totalAmount: 0,
      discount: 0,
      finalAmount: 0,
      status: 'draft',
      createdAt: '',
      expiresAt: ''
    };
    this.currentStep = 1;
    this.success = '';
  }

  getDiscountPercentage(): number {
    const memberCount = this.groupBooking.members.length;
    if (memberCount >= 10) return 15;
    if (memberCount >= 5) return 10;
    if (memberCount >= 3) return 5;
    return 0;
  }

  getExpirationTime(): string {
    const expiration = new Date(this.groupBooking.expiresAt);
    const now = new Date();
    const diff = expiration.getTime() - now.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    } else if (minutes > 0) {
      return `${minutes}m`;
    } else {
      return 'Expired';
    }
  }

  isStepCompleted(step: number): boolean {
    switch (step) {
      case 1: return this.groupBooking.groupName.trim() !== '';
      case 2: return this.groupBooking.members.length >= 2;
      case 3: return this.groupBooking.members.every(m => m.status === 'confirmed');
      case 4: return this.groupBooking.finalAmount > 0;
      default: return false;
    }
  }

  getStepStatus(step: number): string {
    if (step < this.currentStep) return 'completed';
    if (step === this.currentStep) return 'current';
    return 'pending';
  }
}
