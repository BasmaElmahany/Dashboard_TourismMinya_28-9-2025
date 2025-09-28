import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-data-table',
  template: `
    <div class="data-table-container">
      <p>Shared data table component - Coming soon!</p>
    </div>
  `,
  styles: [`
    .data-table-container {
      padding: 20px;
      text-align: center;
      color: var(--medium-gray);
    }
  `]
})
export class DataTableComponent {
  @Input() data: any[] = [];
  @Input() columns: any[] = [];
  @Output() rowClick = new EventEmitter<any>();
}
