import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats-card',
  template: `
    <mat-card class="stats-card" [ngClass]="colorClass">
      <mat-card-content>
        <div class="stat-header">
          <div class="stat-info">
            <h3>{{ title }}</h3>
            <div class="stat-value">{{ value | number }}</div>
            <div *ngIf="change" class="stat-change" [ngClass]="changeType">
              <mat-icon>{{ changeType === 'positive' ? 'trending_up' : 'trending_down' }}</mat-icon>
              <span>{{ change }}</span>
            </div>
          </div>
          <div class="stat-icon" [ngClass]="iconBgClass">
            <mat-icon>{{ icon }}</mat-icon>
          </div>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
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
  `]
})
export class StatsCardComponent {
  @Input() title: string = '';
  @Input() value: number = 0;
  @Input() icon: string = '';
  @Input() colorClass: string = '';
  @Input() iconBgClass: string = '';
  @Input() change?: string;
  @Input() changeType?: 'positive' | 'negative';
}
