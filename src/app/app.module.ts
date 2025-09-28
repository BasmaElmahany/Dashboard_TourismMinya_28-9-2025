import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { MatButtonToggleModule } from '@angular/material/button-toggle';

// Angular Material Modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatTabsModule } from '@angular/material/tabs';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatTooltipModule } from '@angular/material/tooltip';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

// Layout Components
import { SidebarComponent } from './components/layout/sidebar.component';
import { HeaderComponent } from './components/layout/header.component';

// Page Components
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { AttractionsComponent } from './components/attractions/attractions.component';
import { HotelsComponent } from './components/hotels/hotels.component';
import { RestaurantsComponent } from './components/restaurants/restaurants.component';
import { EventsComponent } from './components/events/events.component';
import { ItinerariesComponent } from './components/itineraries/itineraries.component';
import { BlogComponent } from './components/blog/blog.component';
import { SettingsComponent } from './components/settings/settings.component';

// Shared Components
import { StatsCardComponent } from './components/shared/stats-card.component';
import { DataTableComponent } from './components/shared/data-table.component';
import { FormDialogComponent } from './components/shared/form-dialog.component';
import { ConfirmDialogComponent } from './components/shared/confirm-dialog.component';

@NgModule({
  declarations: [
    AppComponent,
    
    // Layout Components
    SidebarComponent,
    HeaderComponent,
    
    // Page Components
    DashboardComponent,
    AttractionsComponent,
    HotelsComponent,
    RestaurantsComponent,
    EventsComponent,
    ItinerariesComponent,
    BlogComponent,
    SettingsComponent,
    
    // Shared Components
    StatsCardComponent,
    DataTableComponent,
    FormDialogComponent,
    ConfirmDialogComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    
    // Angular Material Modules
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatCheckboxModule,
    MatSlideToggleModule,
    MatDialogModule,
    MatSnackBarModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatTabsModule,
    MatExpansionModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatMenuModule,
    MatBadgeModule,
    MatTooltipModule,
    MatButtonModule, MatButtonToggleModule  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
