import { Routes } from '@angular/router';
import { UserLanding } from './user/user-landing/user-landing';
import { UserLogin } from './user/user-login/user-login';
import { BookingComponent } from './user/booking/booking';
import { EventComponent } from './user/event/event';
import { Payment } from './user/payment/payment';
import { TicketComponent } from './user/ticket/ticket';
import { Venue } from './user/venue/venue';
import { Location } from './user/location/location';
import { UserDashboard } from './user/user-dashboard/user-dashboard';
import { TestLocationComponent } from './test-location.component';

// Admin components
import { AdminLandingpage } from './admin/admin-landingpage/admin-landingpage';
import { AdminLoginComponent } from './admin/admin-login/admin-login';
import { AdminDashboardComponent } from './admin/admin-dashboard/admin-dashboard';
import { ManageUserComponent } from './admin/manage-user/manage-user';
import { ManageEventComponent } from './admin/manage-event/manage-event';
import { ManageVenueComponent } from './admin/manage-venue/manage-venue';
import { ManageBookingComponent } from './admin/manage-booking/manage-booking';
import { ManagePaymentComponent } from './admin/manage-payment/manage-payment';
import { ApiKeyManagerComponent } from './components/api-key-manager/api-key-manager';

// Category components
import { CategoryConcert } from './user/category-concert/category-concert';
import { CategoryFestival } from './user/category-festival/category-festival';
import { CategoryParty } from './user/category-party/category-party';

export const routes: Routes = [
  { path: '', redirectTo: 'user', pathMatch: 'full' },
  
  // User routes
  { path: 'user', component: UserLanding },
  { path: 'user/login', component: UserLogin },
  { path: 'user/dashboard', component: UserDashboard },
  { path: 'user/booking', component: BookingComponent },
  { path: 'user/event', component: EventComponent },
  { path: 'user/event/:id', component: EventComponent },
  { path: 'user/payment', component: Payment },
  { path: 'user/ticket', component: TicketComponent },
  { path: 'user/venue', component: Venue },
  { path: 'user/location', component: Location },
  { path: 'user/api-keys', component: ApiKeyManagerComponent },
  { path: 'test-location', component: TestLocationComponent },
  
  // Category routes
  { path: 'user/category/concert', component: CategoryConcert },
  { path: 'user/category/festival', component: CategoryFestival },
  { path: 'user/category/party', component: CategoryParty },
  
  // Admin routes
  { path: 'admin', component: AdminLandingpage },
  { path: 'admin/login', component: AdminLoginComponent },
  { path: 'admin/dashboard', component: AdminDashboardComponent },
  { path: 'admin/users', component: ManageUserComponent },
  { path: 'admin/events', component: ManageEventComponent },
  { path: 'admin/venues', component: ManageVenueComponent },
  { path: 'admin/bookings', component: ManageBookingComponent },
  { path: 'admin/payments', component: ManagePaymentComponent },

  { path: '**', redirectTo: 'user' } // fallback
];
