import { Component } from '@angular/core';

@Component({
  selector: 'app-confirm-dialog',
  template: `
    <div class="confirm-dialog-container">
      <p>Shared confirm dialog component - Coming soon!</p>
    </div>
  `,
  styles: [`
    .confirm-dialog-container {
      padding: 20px;
      text-align: center;
      color: var(--medium-gray);
    }
  `]
})
export class ConfirmDialogComponent {}
