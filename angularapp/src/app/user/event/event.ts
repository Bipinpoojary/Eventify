import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-event',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './event.html',
  styleUrls: ['./event.css']
})
export class Event implements OnInit {
  activeTab = 'details';
  selectedVenue = 'Sunburn Union';
  
  event = {
    title: 'DANDIYA 2025',
    organizer: 'Sunburn UNION',
    venue: 'Sunburn Union',
    location: 'Koramangala, Bengaluru',
    date: '22/09/2025 - 03/10/2025',
    time: 'Mon 07:00 PM to 01:00 AM',
    price: '299',
    originalPrice: '499',
    discount: '200',
    image: 'https://images.unsplash.com/photo-1571266028243-e68f8570c1e8?w=800&h=400&fit=crop',
    description: `✨ Navratri Dandiya Mahotsav 2025 – India's Biggest Dandiya Celebration! ✨

The season of colours, devotion, and dance is here! 🌸💫 This Navratri, immerse yourself in the grand **Dandiya Mahotsav** brought to you by **Sunburn Union** – where tradition meets celebration most spectacularly!

**What's in store for you:**

💃 Dance to the beats of Garba and Dandiya with vibrant performers.
🥁 Feel the energy of live **Dhol** and power-packed **DJ sets** that will keep you moving all night long.
🎶 Groove to the fusion of traditional and modern music for a non-stop festive vibe.
📸 Capture your best festive looks at our specially curated **photo booths**.
🌸 Walk into a world of stunning festive décor, glowing lights, and cultural magic.

Bring your friends, family, and your best dandiya moves – let's make this Navratri unforgettable! 🎉`
  };

  discounts = [
    {
      title: 'Start with a Discount! 10% OFF',
      description: 'Enjoy 10% OFF (up to ₹100) on your very first ticket booking through our mobile app. Book now and make your first event even more special!',
      code: 'TQAPPWELCOME',
      expanded: false
    },
    {
      title: 'Exclusive Deal Flat Rs 200 OFF',
      description: 'Get flat ₹200 off on your ticket booking. Limited time offer!',
      code: 'SUNBURN200TQ',
      expanded: false
    }
  ];

  constructor(private router: Router, private route: ActivatedRoute) {}

  ngOnInit(): void {
    // Get event ID from route params if needed
    // const eventId = this.route.snapshot.paramMap.get('id');
  }

  setActiveTab(tab: string): void {
    this.activeTab = tab;
  }

  toggleDiscount(index: number): void {
    this.discounts[index].expanded = !this.discounts[index].expanded;
  }

  bookNow(): void {
    console.log('Booking event:', this.event.title);
    // Navigate to payment or show booking modal
    this.router.navigate(['/user/payment']);
  }

  goBack(): void {
    this.router.navigate(['/user/booking']);
  }

  shareEvent(): void {
    console.log('Sharing event:', this.event.title);
    // Implement share functionality
  }

  formatDescription(description: string): string {
    return description
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
  }

  getOtherEvents(): any[] {
    return [
      {
        title: 'Dandiya Night Special',
        date: '25 Sep 2025',
        price: '199',
        image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=200&fit=crop'
      },
      {
        title: 'Garba Fusion Night',
        date: '28 Sep 2025',
        price: '350',
        image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=300&h=200&fit=crop'
      },
      {
        title: 'Traditional Dandiya',
        date: '30 Sep 2025',
        price: '250',
        image: 'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=300&h=200&fit=crop'
      }
    ];
  }
}
