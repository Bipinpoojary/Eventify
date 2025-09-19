import { Routes } from '@angular/router';
import { UserLanding } from './user/user-landing/user-landing';
import { UserLogin } from './user/user-login/user-login';
import { UserSignup } from './user/user-signup/user-signup';
import { BookingComponent } from './user/booking/booking';
import { Event } from './user/event/event';
import { Payment } from './user/payment/payment';

export const routes: Routes = [
  { path: '', redirectTo: 'user', pathMatch: 'full' },
  { path: 'user', component: UserLanding },
  { path: 'user/login', component: UserLogin },
  { path: 'user/signup', component: UserSignup },
  { path: 'user/booking', component: BookingComponent },
  { path: 'user/event', component: Event },
  { path: 'user/payment', component: Payment },

  // optional sub-pages you might add later:
  // { path: 'admin/users', loadComponent: () => import('./admin/users/users.component').then(m => m.UsersComponent) },
  // { path: 'admin/bookings', loadComponent: () => import('./admin/bookings/bookings.component').then(m => m.BookingsComponent) },
  // { path: 'admin/activity', loadComponent: () => import('./admin/activity/activity.component').then(m => m.ActivityComponent) },

  { path: '**', redirectTo: 'user' } // fallback
];
