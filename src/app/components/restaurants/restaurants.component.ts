import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-restaurants',
  template: `
    <div class="restaurants-container fade-in">
      <div class="page-header">
        <div class="header-content">
          <h1>Restaurants Management</h1>
          <p>Manage restaurant directory and dining options</p>
        </div>
        <div class="header-actions">
          <button mat-raised-button color="primary">
            <mat-icon>add</mat-icon>
            Add Restaurant
          </button>
        </div>
      </div>

      <mat-card class="coming-soon-card">
        <mat-card-content>
          <div class="coming-soon-content">
            <mat-icon class="coming-soon-icon">restaurant</mat-icon>
            <h2>Restaurants Management</h2>
            <p>Comprehensive restaurant management system coming soon!</p>
            <p>Features will include:</p>
            <ul>
              <li>Restaurant listings with detailed information</li>
              <li>Cuisine types and menu management</li>
              <li>Operating hours and contact details</li>
              <li>Price ranges and specialties</li>
              <li>Reviews and ratings system</li>
              <li>Delivery and reservation options</li>
            </ul>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .restaurants-container {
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
export class RestaurantsComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
