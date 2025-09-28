import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-settings',
  template: `
    <div class="settings-container fade-in">
      <div class="page-header">
        <div class="header-content">
          <h1>Settings</h1>
          <p>System configuration and preferences</p>
        </div>
      </div>

      <mat-card class="coming-soon-card">
        <mat-card-content>
          <div class="coming-soon-content">
            <mat-icon class="coming-soon-icon">settings</mat-icon>
            <h2>Settings & Configuration</h2>
            <p>Comprehensive settings management coming soon!</p>
            <p>Features will include:</p>
            <ul>
              <li>User account and profile management</li>
              <li>System preferences and defaults</li>
              <li>API configuration and integrations</li>
              <li>Backup and restore options</li>
              <li>Security and access controls</li>
              <li>Notification preferences</li>
            </ul>
          </div>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .settings-container {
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
export class SettingsComponent implements OnInit {
  constructor() {}

  ngOnInit(): void {}
}
