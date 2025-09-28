import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AttractionsComponent } from './components/attractions/attractions.component';
import { HotelsComponent } from './components/hotels/hotels.component';
import { RestaurantsComponent } from './components/restaurants/restaurants.component';
import { EventsComponent } from './components/events/events.component';
import { ItinerariesComponent } from './components/itineraries/itineraries.component';
import { BlogComponent } from './components/blog/blog.component';
import { SettingsComponent } from './components/settings/settings.component';

const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'attractions', component: AttractionsComponent },
  { path: 'hotels', component: HotelsComponent },
  { path: 'restaurants', component: RestaurantsComponent },
  { path: 'events', component: EventsComponent },
  { path: 'itineraries', component: ItinerariesComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'settings', component: SettingsComponent },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
