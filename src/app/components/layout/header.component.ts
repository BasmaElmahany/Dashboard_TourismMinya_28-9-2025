import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-header',
  template: `
    <mat-toolbar class="header-toolbar">
      <button
        type="button"
        aria-label="Toggle sidenav"
        mat-icon-button
        (click)="onMenuToggle()"
        *ngIf="isHandset">
        <mat-icon>menu</mat-icon>
      </button>

      <div class="header-title">
        <h1>{{ getPageTitle() }}</h1>
        <span class="breadcrumb">{{ getBreadcrumb() }}</span>
      </div>

      <div class="header-spacer"></div>

      <div class="header-actions">
        <!-- Search -->
        <button mat-icon-button class="header-action-btn" matTooltip="Search">
          <mat-icon>search</mat-icon>
        </button>

        <!-- Notifications -->
        <button mat-icon-button class="header-action-btn" matTooltip="Notifications">
          <mat-icon matBadge="3" matBadgeColor="warn" matBadgeSize="small">notifications</mat-icon>
        </button>

        <!-- Settings Menu -->
        <button mat-icon-button [matMenuTriggerFor]="settingsMenu" class="header-action-btn">
          <mat-icon>more_vert</mat-icon>
        </button>
        <mat-menu #settingsMenu="matMenu">
          <button mat-menu-item>
            <mat-icon>person</mat-icon>
            <span>Profile</span>
          </button>
          <button mat-menu-item>
            <mat-icon>settings</mat-icon>
            <span>Settings</span>
          </button>
          <mat-divider></mat-divider>
          <button mat-menu-item>
            <mat-icon>exit_to_app</mat-icon>
            <span>Logout</span>
          </button>
        </mat-menu>

        <!-- User Avatar -->
        <div class="user-avatar-container">
          <button mat-icon-button class="user-avatar">
            <mat-icon>account_circle</mat-icon>
          </button>
        </div>
      </div>
    </mat-toolbar>
  `,
  styles: [`
    .header-toolbar {
      background: white;
      color: var(--dark-gray);
      border-bottom: 1px solid var(--light-gray);
      padding: 0 24px;
      height: 64px;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .header-title {
      display: flex;
      flex-direction: column;
      margin-left: 16px;
    }

    .header-title h1 {
      margin: 0;
      font-size: 20px;
      font-weight: 600;
      color: var(--nile-blue);
      line-height: 1.2;
    }

    .breadcrumb {
      font-size: 12px;
      color: var(--medium-gray);
      font-weight: 400;
    }

    .header-spacer {
      flex: 1;
    }

    .header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .header-action-btn {
      color: var(--medium-gray);
      transition: color 0.2s ease;
    }

    .header-action-btn:hover {
      color: var(--nile-blue);
    }

    .user-avatar-container {
      margin-left: 8px;
    }

    .user-avatar {
      color: var(--nile-blue);
    }

    .user-avatar mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
    }

    @media (max-width: 768px) {
      .header-toolbar {
        padding: 0 16px;
      }

      .header-title h1 {
        font-size: 18px;
      }

      .breadcrumb {
        display: none;
      }

      .header-actions {
        gap: 4px;
      }
    }

    @media (max-width: 480px) {
      .header-actions .header-action-btn:not(:last-child) {
        display: none;
      }
    }
  `]
})
export class HeaderComponent {
  @Input() isHandset: boolean | null = false;
  @Output() menuToggle = new EventEmitter<void>();

  private pageTitles: { [key: string]: string } = {
    '/dashboard': 'Dashboard',
    '/attractions': 'Attractions Management',
    '/hotels': 'Hotels Management',
    '/restaurants': 'Restaurants Management',
    '/events': 'Events Management',
    '/itineraries': 'Itineraries Management',
    '/blog': 'Blog Management',
    '/settings': 'Settings'
  };

  private breadcrumbs: { [key: string]: string } = {
    '/dashboard': 'Overview and Analytics',
    '/attractions': 'Manage Tourist Attractions',
    '/hotels': 'Manage Hotel Listings',
    '/restaurants': 'Manage Restaurant Directory',
    '/events': 'Manage Events and Activities',
    '/itineraries': 'Manage Travel Itineraries',
    '/blog': 'Manage Blog Posts and Articles',
    '/settings': 'System Configuration'
  };

  onMenuToggle(): void {
    this.menuToggle.emit();
  }

  getPageTitle(): string {
    const currentUrl = window.location.pathname;
    return this.pageTitles[currentUrl] || 'Minya Tourism Admin';
  }

  getBreadcrumb(): string {
    const currentUrl = window.location.pathname;
    return this.breadcrumbs[currentUrl] || 'Admin Dashboard';
  }
}
