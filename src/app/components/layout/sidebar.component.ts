import { Component, EventEmitter, Output } from '@angular/core';
import { Router, NavigationEnd,Event } from '@angular/router';
import { filter } from 'rxjs/operators';

interface MenuItem {
  path: string;
  label: string;
  icon: string;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  template: `
    <div class="sidebar-header">
      <div class="logo-container">
        <i class="fas fa-pyramid" style="font-size: 32px; color: var(--golden-sand);"></i>
        <div class="logo-text">
          <h2>Minya Tourism</h2>
          <span>Admin Dashboard</span>
        </div>
      </div>
    </div>

    <nav class="sidebar-nav">
      <div class="nav-section">
        <h3 class="nav-section-title">Main</h3>
        <ul class="nav-list">
          <li *ngFor="let item of mainMenuItems" 
              class="nav-item"
              [class.active]="isActive(item.path)">
            <a [routerLink]="item.path" 
               class="nav-link"
               (click)="onMenuClick()">
              <i [class]="'fas ' + item.icon" class="nav-icon"></i>
              <span class="nav-label">{{ item.label }}</span>
              <span *ngIf="item.badge" class="nav-badge">{{ item.badge }}</span>
            </a>
          </li>
        </ul>
      </div>

      <div class="nav-section">
        <h3 class="nav-section-title">Content Management</h3>
        <ul class="nav-list">
          <li *ngFor="let item of contentMenuItems" 
              class="nav-item"
              [class.active]="isActive(item.path)">
            <a [routerLink]="item.path" 
               class="nav-link"
               (click)="onMenuClick()">
              <i [class]="'fas ' + item.icon" class="nav-icon"></i>
              <span class="nav-label">{{ item.label }}</span>
              <span *ngIf="item.badge" class="nav-badge">{{ item.badge }}</span>
            </a>
          </li>
        </ul>
      </div>

      <div class="nav-section">
        <h3 class="nav-section-title">System</h3>
        <ul class="nav-list">
          <li *ngFor="let item of systemMenuItems" 
              class="nav-item"
              [class.active]="isActive(item.path)">
            <a [routerLink]="item.path" 
               class="nav-link"
               (click)="onMenuClick()">
              <i [class]="'fas ' + item.icon" class="nav-icon"></i>
              <span class="nav-label">{{ item.label }}</span>
            </a>
          </li>
        </ul>
      </div>
    </nav>

    <div class="sidebar-footer">
      <div class="user-info">
        <div class="user-avatar">
          <i class="fas fa-user"></i>
        </div>
        <div class="user-details">
          <span class="user-name">Admin User</span>
          <span class="user-role">Administrator</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      height: 100%;
      background: var(--nile-blue);
      color: white;
    }

    .sidebar-header {
      padding: 24px 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .logo-container {
      display: flex;
      align-items: center;
      gap: 16px;
    }

    .logo-text h2 {
      margin: 0;
      font-size: 20px;
      font-weight: 600;
      color: white;
    }

    .logo-text span {
      font-size: 12px;
      color: var(--golden-sand);
      font-weight: 500;
    }

    .sidebar-nav {
      flex: 1;
      padding: 20px 0;
      overflow-y: auto;
    }

    .nav-section {
      margin-bottom: 32px;
    }

    .nav-section-title {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      color: rgba(255, 255, 255, 0.6);
      margin: 0 20px 12px;
      letter-spacing: 0.5px;
    }

    .nav-list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .nav-item {
      margin: 2px 12px;
    }

    .nav-link {
      display: flex;
      align-items: center;
      padding: 12px 16px;
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      border-radius: 8px;
      transition: all 0.2s ease;
      position: relative;
    }

    .nav-link:hover {
      background: rgba(255, 255, 255, 0.1);
      color: white;
    }

    .nav-item.active .nav-link {
      background: var(--golden-sand);
      color: var(--nile-blue);
      font-weight: 600;
    }

    .nav-icon {
      width: 20px;
      text-align: center;
      margin-right: 12px;
      font-size: 16px;
    }

    .nav-label {
      flex: 1;
      font-size: 14px;
    }

    .nav-badge {
      background: #ef4444;
      color: white;
      font-size: 11px;
      font-weight: 600;
      padding: 2px 6px;
      border-radius: 10px;
      min-width: 18px;
      text-align: center;
    }

    .sidebar-footer {
      padding: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .user-avatar {
      width: 40px;
      height: 40px;
      background: var(--golden-sand);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--nile-blue);
      font-size: 16px;
    }

    .user-details {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-size: 14px;
      font-weight: 600;
      color: white;
    }

    .user-role {
      font-size: 12px;
      color: rgba(255, 255, 255, 0.6);
    }

    @media (max-width: 768px) {
      .sidebar-header {
        padding: 16px;
      }

      .logo-text h2 {
        font-size: 18px;
      }

      .nav-section-title {
        margin: 0 16px 8px;
      }

      .nav-item {
        margin: 2px 8px;
      }

      .nav-link {
        padding: 10px 12px;
      }
    }
  `]
})
export class SidebarComponent {
  @Output() menuToggle = new EventEmitter<void>();
  showNavigation = true;
  currentRoute = '';

  mainMenuItems: MenuItem[] = [
    { path: '/dashboard', label: 'Dashboard', icon: 'fa-chart-line' }
  ];

  contentMenuItems: MenuItem[] = [
    { path: '/attractions', label: 'Attractions', icon: 'fa-map-marker-alt' },
    { path: '/hotels', label: 'Hotels', icon: 'fa-building' },
    { path: '/restaurants', label: 'Restaurants', icon: 'fa-utensils' },
    { path: '/events', label: 'Events', icon: 'fa-calendar-alt' },
    { path: '/itineraries', label: 'Itineraries', icon: 'fa-route' },
    { path: '/blog', label: 'Blog Posts', icon: 'fa-edit' }
  ];

  systemMenuItems: MenuItem[] = [
    { path: '/settings', label: 'Settings', icon: 'fa-cog' }
  ];
 constructor(private router: Router) {
    this.router.events
      .pipe(
        filter((event: Event): event is NavigationEnd => event instanceof NavigationEnd)
      )
      .subscribe((event: NavigationEnd) => {
        this.showNavigation = event.url !== '/';
      });
  }

  isActive(path: string): boolean {
    return this.currentRoute === path;
  }

  onMenuClick(): void {
    this.menuToggle.emit();
  }
}
