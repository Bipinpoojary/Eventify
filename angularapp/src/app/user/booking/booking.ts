import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../service/api.service';
import { Event as EventModel } from '../../model/event.model';

interface EventDetails {
  id: number;
  title: string;
  image: string;
  date: string;
  time: string;
  duration: string;
  ageLimit: string;
  language: string;
  genre: string;
  venue: string;
  price: string;
  available: boolean;
  interestCount: number;
  isInterested: boolean;
  categories: string[];
  sponsors?: string[];
  bookingAlert?: string;
}

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent implements OnInit {
  selectedEvent: EventDetails | null = null;
  error: string | null = null;

  constructor(
    private router: Router, 
    private route: ActivatedRoute,
    private apiService: ApiService
  ) {}

  // Sample event details data
  private eventDetailsData: { [key: number]: EventDetails } = {
    1: {
      id: 1,
      title: 'Navratri Dandiya Mahotsav 2025',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&q=80',
      date: 'Sat 15 Nov 2025',
      time: '7:00 PM',
      duration: '2 Hours',
      ageLimit: 'Age Limit - 3yrs +',
      language: 'Hindi',
      genre: 'Bollywood, Folk, Fusion, Indian pop, Indie',
      venue: 'Gymkhana Club: Sec 29, Gurugram',
      price: '299',
      available: true,
      interestCount: 188,
      isInterested: false,
      categories: ['Concerts', 'Music Shows'],
      sponsors: ['NBT नवभारत टाइम्स', 'Bennett & Coleman THE TIMES OF INDIA', 'महाराष्ट्र टाइम्स'],
      bookingAlert: 'Bookings are filling fast for Delhi-NCR'
    },
    2: {
      id: 2,
      title: 'Dandiya Utsav 2025 At Nexus Mall Koramangala',
      image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&h=400&fit=crop&q=80',
      date: 'Sat 27 Sep 2025',
      time: '4:00 PM',
      duration: '3 Hours',
      ageLimit: 'Age Limit - 5yrs +',
      language: 'Hindi, English',
      genre: 'Folk, Traditional, Cultural',
      venue: 'Nexus Mall, Koramangala, Bengaluru',
      price: '499',
      available: true,
      interestCount: 245,
      isInterested: false,
      categories: ['Festivals', 'Cultural Events']
    },
    3: {
      id: 3,
      title: 'DANDIYA GARBA',
      image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&h=400&fit=crop&q=80',
      date: 'Mon 22 Sep 2025',
      time: '4:00 PM',
      duration: '4 Hours',
      ageLimit: 'Age Limit - 3yrs +',
      language: 'Hindi, Gujarati',
      genre: 'Folk, Traditional, Garba',
      venue: 'HOWLN PUB, Bengaluru',
      price: '199',
      available: true,
      interestCount: 156,
      isInterested: false,
      categories: ['Cultural Events', 'Dance']
    },
    4: {
      id: 4,
      title: 'Electronic Music Night',
      image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop&q=80',
      date: 'Fri 25 Sep 2025',
      time: '9:00 PM',
      duration: '5 Hours',
      ageLimit: 'Age Limit - 18yrs +',
      language: 'English',
      genre: 'Electronic, EDM, House, Techno',
      venue: 'Club Cubana, Bengaluru',
      price: '799',
      available: true,
      interestCount: 324,
      isInterested: false,
      categories: ['Concerts', 'Electronic Music']
    },
    5: {
      id: 5,
      title: 'Bollywood Night Special',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&q=80',
      date: 'Sun 28 Sep 2025',
      time: '8:00 PM',
      duration: '3 Hours',
      ageLimit: 'Age Limit - 5yrs +',
      language: 'Hindi',
      genre: 'Bollywood, Pop, Dance',
      venue: 'Hard Rock Cafe, Bengaluru',
      price: '599',
      available: true,
      interestCount: 198,
      isInterested: false,
      categories: ['Concerts', 'Bollywood Music']
    },
        6: {
          id: 6,
          title: 'Hip Hop Battle Night',
          image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop&q=80',
          date: 'Thu 26 Sep 2025',
          time: '7:30 PM',
          duration: '4 Hours',
          ageLimit: 'Age Limit - 16yrs +',
          language: 'English, Hindi',
          genre: 'Hip Hop, Rap, Urban',
          venue: 'Social, Bengaluru',
          price: '399',
          available: true,
          interestCount: 267,
          isInterested: false,
          categories: ['Concerts', 'Hip Hop', 'Battle']
        },
        // Main Landing Page Events
        7: {
          id: 7,
          title: 'DANDIYA 2025',
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&q=80',
          date: 'Sun 22 Sep - Tue 01 Oct 2025',
          time: '7:00 PM',
          duration: '10 Days',
          ageLimit: 'All Ages',
          language: 'Hindi, Gujarati',
          genre: 'Folk, Traditional, Garba, Dandiya',
          venue: 'Sunburn Union, Koramangala, Bengaluru',
          price: '500',
          available: true,
          interestCount: 93,
          isInterested: false,
          categories: ['Festivals', 'Cultural Events', 'Dandiya'],
          sponsors: ['Sunburn Union', 'Eventify Official'],
          bookingAlert: 'Navratri special - Limited tickets available'
        },
        8: {
          id: 8,
          title: 'ELECTRONIC FEST 2025',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop&q=80',
          date: 'Wed 15 Oct - Fri 17 Oct 2025',
          time: '6:00 PM',
          duration: '3 Days',
          ageLimit: 'Age Limit - 18yrs +',
          language: 'English',
          genre: 'Electronic, EDM, House, Techno',
          venue: 'BOHO Sarjapura, Bengaluru',
          price: '500',
          available: true,
          interestCount: 643,
          isInterested: false,
          categories: ['Festivals', 'Electronic Music', 'EDM'],
          sponsors: ['BOHO Events', 'Electronic Music Society'],
          bookingAlert: 'Early bird discount available - Book now!'
        },
        9: {
          id: 9,
          title: 'COMEDY NIGHT SPECIAL',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&q=80',
          date: 'Sat 25 Oct 2025',
          time: '8:00 PM',
          duration: '3 Hours',
          ageLimit: 'Age Limit - 16yrs +',
          language: 'Hindi, English',
          genre: 'Comedy, Stand-up, Entertainment',
          venue: 'THE FIXX Indiranagar, Bengaluru',
          price: '500',
          available: true,
          interestCount: 749,
          isInterested: false,
          categories: ['Comedy', 'Entertainment', 'Stand-up'],
          sponsors: ['THE FIXX', 'Comedy Central'],
          bookingAlert: 'Combo offer includes dinner - Limited seats!'
        },
        10: {
          id: 10,
          title: 'BOLLYWOOD NIGHT',
          image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&q=80',
          date: 'Sat 02 Nov - Sun 03 Nov 2025',
          time: '7:30 PM',
          duration: '2 Days',
          ageLimit: 'All Ages',
          language: 'Hindi, English',
          genre: 'Bollywood, Dance, Pop, Entertainment',
          venue: 'Tesorio HSR, Bengaluru',
          price: '500',
          available: true,
          interestCount: 475,
          isInterested: false,
          categories: ['Bollywood', 'Dance', 'Entertainment'],
          sponsors: ['Tesorio Events', 'Bollywood Music'],
          bookingAlert: 'Group discount available for 4+ people'
        },
        11: {
          id: 11,
          title: 'ROOFTOP PARTY',
          image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&h=400&fit=crop&q=80',
          date: 'Sat 08 Nov 2025',
          time: '6:00 PM',
          duration: '6 Hours',
          ageLimit: 'Age Limit - 21yrs +',
          language: 'English, Hindi',
          genre: 'Electronic, House, Commercial, Party',
          venue: 'SkyDeck Koramangala, Bengaluru',
          price: '500',
          available: true,
          interestCount: 527,
          isInterested: false,
          categories: ['Parties', 'Rooftop Events', 'Nightlife'],
          sponsors: ['SkyDeck', 'Premium Events'],
          bookingAlert: 'Happy hour 50% off on all drinks'
        },
        // Concert Events
        101: {
          id: 101,
          title: 'Rock Concert 2025',
          image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop&q=80',
          date: 'Wed 15 Oct 2025',
          time: '7:00 PM',
          duration: '4 Hours',
          ageLimit: 'Age Limit - 16yrs +',
          language: 'English',
          genre: 'Rock, Alternative, Metal',
          venue: 'Concert Hall Bengaluru',
          price: '1500',
          available: true,
          interestCount: 2500,
          isInterested: false,
          categories: ['Concerts', 'Rock Music'],
          bookingAlert: 'Limited seats available for this rock concert'
        },
        102: {
          id: 102,
          title: 'Jazz Night Special',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop&q=80',
          date: 'Mon 20 Oct 2025',
          time: '8:00 PM',
          duration: '3.5 Hours',
          ageLimit: 'Age Limit - 18yrs +',
          language: 'English',
          genre: 'Jazz, Blues, Soul',
          venue: 'Jazz Club Bengaluru',
          price: '800',
          available: true,
          interestCount: 1200,
          isInterested: false,
          categories: ['Concerts', 'Jazz Music']
        },
        103: {
          id: 103,
          title: 'Classical Music Evening',
          image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&q=80',
          date: 'Sat 25 Oct 2025',
          time: '6:30 PM',
          duration: '2.5 Hours',
          ageLimit: 'Age Limit - 5yrs +',
          language: 'Hindi, English',
          genre: 'Classical, Indian Classical, Instrumental',
          venue: 'Classical Hall Bengaluru',
          price: '1200',
          available: true,
          interestCount: 1800,
          isInterested: false,
          categories: ['Concerts', 'Classical Music']
        },
        // Festival Events
        201: {
          id: 201,
          title: 'Cultural Festival 2025',
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&q=80',
          date: 'Fri 18 Oct 2025',
          time: '10:00 AM',
          duration: '3 Days',
          ageLimit: 'All Ages',
          language: 'Hindi, English, Regional',
          genre: 'Cultural, Traditional, Folk',
          venue: 'Festival Grounds Bengaluru',
          price: '500',
          available: true,
          interestCount: 4500,
          isInterested: false,
          categories: ['Festivals', 'Cultural Events'],
          bookingAlert: 'Multi-day festival with various activities'
        },
        202: {
          id: 202,
          title: 'Food Festival Extravaganza',
          image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&h=400&fit=crop&q=80',
          date: 'Tue 22 Oct 2025',
          time: '12:00 PM',
          duration: '3 Days',
          ageLimit: 'All Ages',
          language: 'Hindi, English',
          genre: 'Food, Culinary, International',
          venue: 'Food Court Bengaluru',
          price: '300',
          available: true,
          interestCount: 3200,
          isInterested: false,
          categories: ['Festivals', 'Food Events']
        },
        203: {
          id: 203,
          title: 'Art & Craft Festival',
          image: 'https://images.unsplash.com/photo-1547036967-23d11aacaee0?w=600&h=400&fit=crop&q=80',
          date: 'Mon 28 Oct 2025',
          time: '9:00 AM',
          duration: '3 Days',
          ageLimit: 'All Ages',
          language: 'Hindi, English',
          genre: 'Art, Craft, Traditional, Contemporary',
          venue: 'Art Gallery Bengaluru',
          price: '200',
          available: true,
          interestCount: 2800,
          isInterested: false,
          categories: ['Festivals', 'Art Events']
        },
        // Party Events
        301: {
          id: 301,
          title: 'Rooftop Party Night',
          image: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&h=400&fit=crop&q=80',
          date: 'Sat 19 Oct 2025',
          time: '8:00 PM',
          duration: '6 Hours',
          ageLimit: 'Age Limit - 21yrs +',
          language: 'English, Hindi',
          genre: 'Electronic, House, Commercial',
          venue: 'Rooftop Lounge Bengaluru',
          price: '2000',
          available: true,
          interestCount: 3200,
          isInterested: false,
          categories: ['Parties', 'Rooftop Events'],
          bookingAlert: 'Premium rooftop experience with city views'
        },
        302: {
          id: 302,
          title: 'Pool Party Extravaganza',
          image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&q=80',
          date: 'Mon 21 Oct 2025',
          time: '2:00 PM',
          duration: '6 Hours',
          ageLimit: 'Age Limit - 18yrs +',
          language: 'English, Hindi',
          genre: 'Electronic, Pool Party, Summer',
          venue: 'Pool Club Bengaluru',
          price: '1500',
          available: true,
          interestCount: 2800,
          isInterested: false,
          categories: ['Parties', 'Pool Events']
        },
        303: {
          id: 303,
          title: 'Nightclub Experience',
          image: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=600&h=400&fit=crop&q=80',
          date: 'Sun 26 Oct 2025',
          time: '10:00 PM',
          duration: '6 Hours',
          ageLimit: 'Age Limit - 21yrs +',
          language: 'English, Hindi',
          genre: 'Electronic, EDM, House, Techno',
          venue: 'Nightclub Bengaluru',
          price: '2500',
          available: true,
          interestCount: 2800,
          isInterested: false,
          categories: ['Parties', 'Nightclub Events'],
          bookingAlert: 'VIP experience with premium service'
        }
      };

  ngOnInit(): void {
    this.loadEventDetails();
  }

  loadEventDetails(): void {
    this.route.queryParams.subscribe(params => {
      const eventId = params['eventId'];
      const eventTitle = params['eventTitle'];
      
      if (eventId) {
        const eventIdNum = parseInt(eventId);
        this.selectedEvent = this.eventDetailsData[eventIdNum] || null;
        
        if (!this.selectedEvent) {
          this.error = 'Event not found';
        }
      } else if (eventTitle) {
        // Find event by title
        const event = Object.values(this.eventDetailsData).find(e => 
          e.title.toLowerCase().includes(eventTitle.toLowerCase())
        );
        this.selectedEvent = event || null;
        
        if (!this.selectedEvent) {
          this.error = 'Event not found';
        }
      } else {
        this.error = 'No event specified';
      }
    });
  }

  toggleInterest(): void {
    if (this.selectedEvent) {
      this.selectedEvent.isInterested = !this.selectedEvent.isInterested;
      this.selectedEvent.interestCount += this.selectedEvent.isInterested ? 1 : -1;
    }
  }

  shareEvent(): void {
    if (navigator.share && this.selectedEvent) {
      navigator.share({
        title: this.selectedEvent.title,
        text: `Check out this amazing event: ${this.selectedEvent.title}`,
        url: window.location.href
      });
    } else if (this.selectedEvent) {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.href).then(() => {
        alert('Event link copied to clipboard!');
      });
    }
  }

  proceedToBooking(): void {
    if (this.selectedEvent) {
      // Navigate to payment/checkout page
      this.router.navigate(['/user/payment'], {
        queryParams: {
          eventId: this.selectedEvent.id,
          eventTitle: this.selectedEvent.title,
          price: this.selectedEvent.price
        }
      });
    }
  }

  goBack(): void {
    this.router.navigate(['/user/event']);
  }
}
