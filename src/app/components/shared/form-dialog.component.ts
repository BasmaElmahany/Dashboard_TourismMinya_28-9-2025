import { Component } from '@angular/core';

@Component({
  selector: 'app-form-dialog',
  template: `
    <div class="form-dialog-container">
      <p>Shared form dialog component - Coming soon!</p>
    </div>
  `,
  styles: [`
    .form-dialog-container {
      padding: 20px;
      text-align: center;
      color: var(--medium-gray);
    }
  `]
})
export class FormDialogComponent {}
