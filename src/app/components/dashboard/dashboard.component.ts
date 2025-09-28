import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { TourismService } from '../../services/tourism.service';
import { Statistics } from '../../models/tourism.models';

interface StatCard {
  title: string;
  value: number;
  icon: string;
  color: string;
  bgColor: string;
  change?: string;
  changeType?: 'positive' | 'negative';
}

interface ChartData {
  name: string;
  value: number;
  color?: string;
}

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard-container fade-in">
      <!-- Welcome Section -->
      <div class="welcome-section">
        <div class="welcome-content">
          <h1>Welcome to Minya Tourism Admin</h1>
          <p>Manage your tourism content and monitor platform performance</p>
        </div>
        <div class="welcome-actions">
          <button mat-raised-button color="primary" class="action-btn">
            <mat-icon>add</mat-icon>
            Add Content
          </button>
          <button mat-stroked-button class="action-btn">
            <mat-icon>analytics</mat-icon>
            View Reports
          </button>
        </div>
      </div>

      <!-- Statistics Cards -->
      <div class="stats-grid">
        <mat-card *ngFor="let stat of statCards" class="stats-card" [ngClass]="stat.color">
          <mat-card-content>
            <div class="stat-header">
              <div class="stat-info">
                <h3>{{ stat.title }}</h3>
                <div class="stat-value">{{ stat.value | number }}</div>
                <div *ngIf="stat.change" class="stat-change" [ngClass]="stat.changeType">
                  <mat-icon>{{ stat.changeType === 'positive' ? 'trending_up' : 'trending_down' }}</mat-icon>
                  <span>{{ stat.change }}</span>
                </div>
              </div>
              <div class="stat-icon" [ngClass]="stat.bgColor">
                <mat-icon>{{ stat.icon }}</mat-icon>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Charts and Analytics -->
      <div class="charts-grid">
        <!-- Content Distribution Chart -->
        <mat-card class="chart-card">
          <mat-card-header>
            <mat-card-title>Content Distribution</mat-card-title>
            <mat-card-subtitle>Overview of all content types</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="chart-container">
              <canvas #contentChart width="400" height="200"></canvas>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Recent Activity -->
        <mat-card class="activity-card">
          <mat-card-header>
            <mat-card-title>Recent Activity</mat-card-title>
            <mat-card-subtitle>Latest updates and changes</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="activity-list">
              <div *ngFor="let activity of recentActivities" class="activity-item">
                <div class="activity-icon" [ngClass]="activity.type">
                  <mat-icon>{{ activity.icon }}</mat-icon>
                </div>
                <div class="activity-content">
                  <div class="activity-title">{{ activity.title }}</div>
                  <div class="activity-time">{{ activity.time }}</div>
                </div>
                <div class="activity-badge">
                  <span class="badge" [ngClass]="activity.status">{{ activity.action }}</span>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Performance Metrics -->
        <mat-card class="metrics-card">
          <mat-card-header>
            <mat-card-title>Performance Metrics</mat-card-title>
            <mat-card-subtitle>Key performance indicators</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="metrics-grid">
              <div class="metric-item">
                <div class="metric-value">{{ statistics?.averageRating || 0 | number:'1.1-1' }}</div>
                <div class="metric-label">
                  <mat-icon class="metric-icon">star</mat-icon>
                  Average Rating
                </div>
              </div>
              <div class="metric-item">
                <div class="metric-value">{{ statistics?.totalViews || 0 | number }}</div>
                <div class="metric-label">
                  <mat-icon class="metric-icon">visibility</mat-icon>
                  Total Views
                </div>
              </div>
              <div class="metric-item">
                <div class="metric-value">89%</div>
                <div class="metric-label">
                  <mat-icon class="metric-icon">thumb_up</mat-icon>
                  Satisfaction
                </div>
              </div>
              <div class="metric-item">
                <div class="metric-value">2.3K</div>
                <div class="metric-label">
                  <mat-icon class="metric-icon">people</mat-icon>
                  Active Users
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <!-- Quick Actions -->
        <mat-card class="quick-actions-card">
          <mat-card-header>
            <mat-card-title>Quick Actions</mat-card-title>
            <mat-card-subtitle>Common tasks and shortcuts</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="quick-actions-grid">
              <button *ngFor="let action of quickActions" 
                      mat-stroked-button 
                      class="quick-action-btn"
                      [routerLink]="action.route">
                <mat-icon>{{ action.icon }}</mat-icon>
                <span>{{ action.label }}</span>
              </button>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <!-- Loading Spinner -->
      <div *ngIf="loading" class="loading-container">
        <mat-spinner diameter="50"></mat-spinner>
        <p>Loading dashboard data...</p>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      max-width: 1400px;
      margin: 0 auto;
      padding: 0;
    }

    .welcome-section {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
      padding: 24px;
      background: linear-gradient(135deg, var(--nile-blue) 0%, var(--medium-blue) 100%);
      border-radius: 12px;
      color: white;
    }

    .welcome-content h1 {
      margin: 0 0 8px 0;
      font-size: 28px;
      font-weight: 600;
    }

    .welcome-content p {
      margin: 0;
      opacity: 0.9;
      font-size: 16px;
    }

    .welcome-actions {
      display: flex;
      gap: 12px;
    }

    .action-btn {
      min-width: 140px;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 24px;
      margin-bottom: 32px;
    }

    .stats-card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }

    .stats-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .stat-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }

    .stat-info h3 {
      margin: 0 0 8px 0;
      font-size: 14px;
      font-weight: 500;
      color: var(--medium-gray);
    }

    .stat-value {
      font-size: 32px;
      font-weight: 700;
      color: var(--nile-blue);
      margin-bottom: 8px;
    }

    .stat-change {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 12px;
      font-weight: 500;
    }

    .stat-change.positive {
      color: #10b981;
    }

    .stat-change.negative {
      color: #ef4444;
    }

    .stat-change mat-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .stat-icon {
      width: 60px;
      height: 60px;
      border-radius: 12px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .stat-icon.blue {
      background: rgba(59, 130, 246, 0.1);
      color: #3b82f6;
    }

    .stat-icon.green {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .stat-icon.orange {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .stat-icon.purple {
      background: rgba(139, 92, 246, 0.1);
      color: #8b5cf6;
    }

    .stat-icon.pink {
      background: rgba(236, 72, 153, 0.1);
      color: #ec4899;
    }

    .stat-icon.indigo {
      background: rgba(99, 102, 241, 0.1);
      color: #6366f1;
    }

    .charts-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 24px;
    }

    .chart-card,
    .activity-card,
    .metrics-card,
    .quick-actions-card {
      height: fit-content;
    }

    .chart-container {
      height: 300px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .activity-list {
      max-height: 400px;
      overflow-y: auto;
    }

    .activity-item {
      display: flex;
      align-items: center;
      gap: 16px;
      padding: 16px 0;
      border-bottom: 1px solid var(--light-gray);
    }

    .activity-item:last-child {
      border-bottom: none;
    }

    .activity-icon {
      width: 40px;
      height: 40px;
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .activity-icon.attraction {
      background: rgba(59, 130, 246, 0.1);
      color: #3b82f6;
    }

    .activity-icon.hotel {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .activity-icon.restaurant {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .activity-icon.event {
      background: rgba(139, 92, 246, 0.1);
      color: #8b5cf6;
    }

    .activity-icon.blog {
      background: rgba(236, 72, 153, 0.1);
      color: #ec4899;
    }

    .activity-content {
      flex: 1;
    }

    .activity-title {
      font-weight: 500;
      color: var(--dark-gray);
      margin-bottom: 4px;
    }

    .activity-time {
      font-size: 12px;
      color: var(--medium-gray);
    }

    .badge {
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 11px;
      font-weight: 500;
      text-transform: uppercase;
    }

    .badge.created {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .badge.updated {
      background: rgba(59, 130, 246, 0.1);
      color: #3b82f6;
    }

    .badge.published {
      background: rgba(139, 92, 246, 0.1);
      color: #8b5cf6;
    }

    .metrics-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }

    .metric-item {
      text-align: center;
    }

    .metric-value {
      font-size: 24px;
      font-weight: 700;
      color: var(--nile-blue);
      margin-bottom: 8px;
    }

    .metric-label {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      font-size: 12px;
      color: var(--medium-gray);
      font-weight: 500;
    }

    .metric-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .quick-actions-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
    }

    .quick-action-btn {
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 20px;
      height: 80px;
      border: 2px solid var(--light-gray);
      transition: all 0.2s ease;
    }

    .quick-action-btn:hover {
      border-color: var(--nile-blue);
      background: rgba(26, 54, 93, 0.05);
    }

    .quick-action-btn mat-icon {
      font-size: 24px;
      width: 24px;
      height: 24px;
    }

    .quick-action-btn span {
      font-size: 12px;
      font-weight: 500;
    }

    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px;
      gap: 16px;
    }

    .loading-container p {
      color: var(--medium-gray);
      margin: 0;
    }

    @media (max-width: 768px) {
      .welcome-section {
        flex-direction: column;
        gap: 16px;
        text-align: center;
      }

      .welcome-actions {
        width: 100%;
        justify-content: center;
      }

      .stats-grid {
        grid-template-columns: 1fr;
      }

      .charts-grid {
        grid-template-columns: 1fr;
      }

      .metrics-grid {
        grid-template-columns: 1fr;
      }

      .quick-actions-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  loading = true;
  statistics: Statistics | null = null;
  statCards: StatCard[] = [];
  recentActivities: any[] = [];
  quickActions = [
    { label: 'Add Attraction', icon: 'place', route: '/attractions' },
    { label: 'Add Hotel', icon: 'hotel', route: '/hotels' },
    { label: 'Add Restaurant', icon: 'restaurant', route: '/restaurants' },
    { label: 'Create Event', icon: 'event', route: '/events' },
    { label: 'Add Itinerary', icon: 'map', route: '/itineraries' },
    { label: 'Write Blog', icon: 'edit', route: '/blog' }
  ];

  constructor(private tourismService: TourismService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  private loadDashboardData(): void {
    this.loading = true;

    this.tourismService.getStatistics()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (stats) => {
          this.statistics = stats;
          this.createStatCards(stats);
          this.createRecentActivities();
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading dashboard data:', error);
          this.loading = false;
        }
      });
  }

  private createStatCards(stats: Statistics): void {
    this.statCards = [
      {
        title: 'Total Attractions',
        value: stats.attractions.total,
        icon: 'place',
        color: 'blue',
        bgColor: 'blue',
        change: '+12% from last month',
        changeType: 'positive'
      },
      {
        title: 'Hotels Listed',
        value: stats.hotels.total,
        icon: 'hotel',
        color: 'green',
        bgColor: 'green',
        change: '+8% from last month',
        changeType: 'positive'
      },
      {
        title: 'Restaurants',
        value: stats.restaurants.total,
        icon: 'restaurant',
        color: 'orange',
        bgColor: 'orange',
        change: '+15% from last month',
        changeType: 'positive'
      },
      {
        title: 'Active Events',
        value: stats.events.active,
        icon: 'event',
        color: 'purple',
        bgColor: 'purple',
        change: '+25% from last month',
        changeType: 'positive'
      },
      {
        title: 'Itineraries',
        value: stats.itineraries.total,
        icon: 'map',
        color: 'indigo',
        bgColor: 'indigo',
        change: '+18% from last month',
        changeType: 'positive'
      },
      {
        title: 'Blog Posts',
        value: stats.blogPosts.total,
        icon: 'article',
        color: 'pink',
        bgColor: 'pink',
        change: '+22% from last month',
        changeType: 'positive'
      }
    ];
  }

  private createRecentActivities(): void {
    this.recentActivities = [
      {
        title: 'New attraction "Beni Hassan Tombs" added',
        time: '2 hours ago',
        icon: 'place',
        type: 'attraction',
        action: 'created',
        status: 'created'
      },
      {
        title: 'Hotel "Minya Palace" information updated',
        time: '4 hours ago',
        icon: 'hotel',
        type: 'hotel',
        action: 'updated',
        status: 'updated'
      },
      {
        title: 'Cultural festival event published',
        time: '6 hours ago',
        icon: 'event',
        type: 'event',
        action: 'published',
        status: 'published'
      },
      {
        title: 'New blog post "Hidden Gems of Minya" created',
        time: '1 day ago',
        icon: 'article',
        type: 'blog',
        action: 'created',
        status: 'created'
      },
      {
        title: 'Restaurant "Nile View" menu updated',
        time: '2 days ago',
        icon: 'restaurant',
        type: 'restaurant',
        action: 'updated',
        status: 'updated'
      }
    ];
  }
}
