import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-itineraries',
  template: `
    <div class="itineraries-container fade-in">
      <div class="page-header">
        <div class="header-content">
          <h1>Itineraries Management</h1>
          <p>Manage travel itineraries and tour packages</p>
        </div>
        <div class="header-actions">
          <button mat-raised-button color="primary">
            <mat-icon>add</mat-icon>
            Add Itinerary
          </button>
        </div>
      </div>

      <mat-card class="coming-soon-card">
        <mat-card-content>
          <div class="coming-soon-content">
            <mat-icon class="coming-soon-icon">map</mat-icon>
            <h2>Itineraries Management</h2>
            <p>Comprehensive itinerary management system coming soon!</p>
            <p>Features will include:</p>
            <ul>
              <li>Multi-day itinerary creation</li>
              <li>Activity and schedule management</li>
              <li>Difficulty levels and group sizes</li>
              <li>Pricing and inclusions/exclusions</li>
              <li>Booking and availability tracking</li>
              <li>Route mapping and logistics</li>
            </ul>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .itineraries-container {
      max-width: 1400px;
      margin: 0 auto;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 24px;
    }

    .header-content h1 {
      margin: 0 0 8px 0;
      font-size: 28px;
      font-weight: 600;
      color: var(--nile-blue);
    }

    .header-content p {
      margin: 0;
      color: var(--medium-gray);
      font-size: 16px;
    }

    .coming-soon-card {
      text-align: center;
      padding: 40px;
    }

    .coming-soon-content {
      max-width: 600px;
      margin: 0 auto;
    }

    .coming-soon-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: var(--golden-sand);
      margin-bottom: 24px;
    }

    .coming-soon-content h2 {
      color: var(--nile-blue);
      margin-bottom: 16px;
    }

    .coming-soon-content p {
      color: var(--medium-gray);
      margin-bottom: 16px;
    }

    .coming-soon-content ul {
      text-align: left;
      color: var(--medium-gray);
      max-width: 400px;
      margin: 0 auto;
    }

    .coming-soon-content li {
      margin-bottom: 8px;
    }
  `]
})
export class ItinerariesComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
