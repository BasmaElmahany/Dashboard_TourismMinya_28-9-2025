import { Component, OnInit } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container">
      <mat-sidenav-container class="sidenav-container" hasBackdrop="false">
        <!-- Sidebar -->
        <mat-sidenav 
          #drawer 
          class="sidenav" 
          fixedInViewport
          [attr.role]="(isHandset$ | async) ? 'dialog' : 'navigation'"
          [mode]="(isHandset$ | async) ? 'over' : 'side'"
          [opened]="(isHandset$ | async) === false">
          <app-sidebar (menuToggle)="drawer.toggle()"></app-sidebar>
        </mat-sidenav>
        
        <!-- Main Content -->
        <mat-sidenav-content>
          <app-header 
            (menuToggle)="drawer.toggle()"
            [isHandset]="isHandset$ | async">
          </app-header>
          
          <main class="main-content">
            <div class="content-wrapper">
              <router-outlet></router-outlet>
            </div>
          </main>
        </mat-sidenav-content>
      </mat-sidenav-container>
    </div>
  `,
  styles: [`
    .app-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .sidenav-container {
      flex: 1;
    }

    .sidenav {
      width: 280px;
      background: var(--nile-blue);
      color: white;
    }

    .main-content {
      flex: 1;
      background: #FAFAFA;
      overflow-y: auto;
    }

    .content-wrapper {
      padding: 24px;
      max-width: 1400px;
      margin: 0 auto;
    }

    @media (max-width: 768px) {
      .content-wrapper {
        padding: 16px;
      }
    }
  `]
})
export class AppComponent implements OnInit {
  title = 'Minya Tourism Admin Dashboard';

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

  constructor(private breakpointObserver: BreakpointObserver) {}

  ngOnInit(): void {
    // Initialize app
  }
}
