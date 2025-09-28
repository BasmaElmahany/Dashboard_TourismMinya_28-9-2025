import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SelectionModel } from '@angular/cdk/collections';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { FormControl } from '@angular/forms';

import { TourismService } from '../../services/tourism.service';
import { Attraction, AttractionCategory, SearchFilters } from '../../models/tourism.models';
import { MatButtonToggleChange } from '@angular/material/button-toggle';

@Component({
  selector: 'app-attractions',
  template: `
    <div class="attractions-container fade-in">
      <!-- Header -->
      <div class="page-header">
        <div class="header-content">
          <h1>Attractions Management</h1>
          <p>Manage tourist attractions and historical sites</p>
        </div>
        <div class="header-actions">
          <button mat-raised-button color="primary" (click)="openCreateDialog()">
            <mat-icon>add</mat-icon>
            Add Attraction
          </button>
          <button mat-stroked-button [matMenuTriggerFor]="actionsMenu">
            <mat-icon>more_vert</mat-icon>
            Actions
          </button>
          <mat-menu #actionsMenu="matMenu">
            <button mat-menu-item (click)="exportData()">
              <mat-icon>download</mat-icon>
              Export Data
            </button>
            <button mat-menu-item (click)="importData()">
              <mat-icon>upload</mat-icon>
              Import Data
            </button>
            <mat-divider></mat-divider>
            <button mat-menu-item (click)="bulkDelete()" [disabled]="selection.selected.length === 0">
              <mat-icon>delete</mat-icon>
              Delete Selected ({{ selection.selected.length }})
            </button>
          </mat-menu>
        </div>
      </div>

      <!-- Filters and Search -->
      <mat-card class="filters-card">
        <mat-card-content>
          <div class="filters-row">
            <mat-form-field appearance="outline" class="search-field">
              <mat-label>Search attractions...</mat-label>
              <input matInput [formControl]="searchControl" placeholder="Name, description, location...">
              <mat-icon matSuffix>search</mat-icon>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Category</mat-label>
              <mat-select [formControl]="categoryControl">
                <mat-option value="">All Categories</mat-option>
                <mat-option *ngFor="let category of categories" [value]="category.value">
                  {{ category.label }}
                </mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Status</mat-label>
              <mat-select [formControl]="statusControl">
                <mat-option value="">All Status</mat-option>
                <mat-option value="true">Active</mat-option>
                <mat-option value="false">Inactive</mat-option>
              </mat-select>
            </mat-form-field>

            <mat-form-field appearance="outline">
              <mat-label>Featured</mat-label>
              <mat-select [formControl]="featuredControl">
                <mat-option value="">All</mat-option>
                <mat-option value="true">Featured</mat-option>
                <mat-option value="false">Not Featured</mat-option>
              </mat-select>
            </mat-form-field>

            <button mat-stroked-button (click)="clearFilters()">
              <mat-icon>clear</mat-icon>
              Clear
            </button>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Data Table -->
      <mat-card class="table-card">
        <mat-card-content>
          <div class="table-header">
            <div class="table-info">
              <span class="results-count">{{ dataSource.data.length }} attractions found</span>
            </div>
            <div class="table-actions">
              <mat-button-toggle-group [value]="viewMode" (change)="changeViewMode($event)">
                <mat-button-toggle value="table">
                  <mat-icon>table_view</mat-icon>
                </mat-button-toggle>
                <mat-button-toggle value="grid">
                  <mat-icon>grid_view</mat-icon>
                </mat-button-toggle>
              </mat-button-toggle-group>
            </div>
          </div>

          <!-- Table View -->
          <div *ngIf="viewMode === 'table'" class="table-container">
            <table mat-table [dataSource]="dataSource" matSort class="attractions-table">
              <!-- Selection Column -->
              <ng-container matColumnDef="select">
                <th mat-header-cell *matHeaderCellDef>
                  <mat-checkbox (change)="$event ? masterToggle() : null"
                               [checked]="selection.hasValue() && isAllSelected()"
                               [indeterminate]="selection.hasValue() && !isAllSelected()">
                  </mat-checkbox>
                </th>
                <td mat-cell *matCellDef="let row">
                  <mat-checkbox (click)="$event.stopPropagation()"
                               (change)="$event ? selection.toggle(row) : null"
                               [checked]="selection.isSelected(row)">
                  </mat-checkbox>
                </td>
              </ng-container>

              <!-- Image Column -->
              <ng-container matColumnDef="image">
                <th mat-header-cell *matHeaderCellDef>Image</th>
                <td mat-cell *matCellDef="let attraction">
                  <div class="attraction-image">
                    <img [src]="attraction.images?.[0] || 'assets/images/placeholder.jpg'" [alt]="attraction.name"  (error)="onImgError($event)">
                  </div>
                </td>
              </ng-container>

              <!-- Name Column -->
              <ng-container matColumnDef="name">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
                <td mat-cell *matCellDef="let attraction">
                  <div class="attraction-name">
                    <div class="name-primary">{{ attraction.name }}</div>
                    <div class="name-secondary">{{ attraction.nameAr }}</div>
                  </div>
                </td>
              </ng-container>

              <!-- Category Column -->
              <ng-container matColumnDef="category">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Category</th>
                <td mat-cell *matCellDef="let attraction">
                  <span class="category-badge" [ngClass]="attraction.category">
                    {{ getCategoryLabel(attraction.category) }}
                  </span>
                </td>
              </ng-container>

              <!-- Location Column -->
              <ng-container matColumnDef="location">
                <th mat-header-cell *matHeaderCellDef>Location</th>
                <td mat-cell *matCellDef="let attraction">
                  <div class="location-info">
                    <mat-icon class="location-icon">place</mat-icon>
                    <span>{{ attraction.location?.city }}, {{ attraction.location?.governorate }}</span>
                  </div>
                </td>
              </ng-container>

              <!-- Rating Column -->
              <ng-container matColumnDef="rating">
                <th mat-header-cell *matHeaderCellDef mat-sort-header>Rating</th>
                <td mat-cell *matCellDef="let attraction">
                  <div class="rating-info">
                    <div class="rating-stars">
                      <mat-icon class="star-icon">star</mat-icon>
                      <span>{{ attraction.rating || 0 | number:'1.1-1' }}</span>
                    </div>
                    <div class="rating-count">({{ attraction.reviewCount || 0 }} reviews)</div>
                  </div>
                </td>
              </ng-container>

              <!-- Status Column -->
              <ng-container matColumnDef="status">
                <th mat-header-cell *matHeaderCellDef>Status</th>
                <td mat-cell *matCellDef="let attraction">
                  <div class="status-badges">
                    <span class="status-badge" [ngClass]="attraction.isActive ? 'active' : 'inactive'">
                      {{ attraction.isActive ? 'Active' : 'Inactive' }}
                    </span>
                    <span *ngIf="attraction.featured" class="status-badge featured">
                      Featured
                    </span>
                  </div>
                </td>
              </ng-container>

              <!-- Actions Column -->
              <ng-container matColumnDef="actions">
                <th mat-header-cell *matHeaderCellDef>Actions</th>
                <td mat-cell *matCellDef="let attraction">
                  <div class="action-buttons">
                    <button mat-icon-button 
                            color="primary" 
                            matTooltip="View Details"
                            (click)="viewAttraction(attraction)">
                      <mat-icon>visibility</mat-icon>
                    </button>
                    <button mat-icon-button 
                            color="accent" 
                            matTooltip="Edit"
                            (click)="editAttraction(attraction)">
                      <mat-icon>edit</mat-icon>
                    </button>
                    <button mat-icon-button 
                            color="warn" 
                            matTooltip="Delete"
                            (click)="deleteAttraction(attraction)">
                      <mat-icon>delete</mat-icon>
                    </button>
                  </div>
                </td>
              </ng-container>

              <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
              <tr mat-row *matRowDef="let row; columns: displayedColumns;" 
                  (click)="viewAttraction(row)"
                  class="table-row"></tr>
            </table>

            <mat-paginator #paginator
                          [pageSizeOptions]="[10, 25, 50, 100]"
                          [pageSize]="25"
                          showFirstLastButtons>
            </mat-paginator>
          </div>

          <!-- Grid View -->
          <div *ngIf="viewMode === 'grid'" class="grid-container">
            <div class="attractions-grid">
              <mat-card *ngFor="let attraction of dataSource.data" class="attraction-card">
                <div class="card-image">
                  <img [src]="attraction.images?.[0] || 'assets/images/placeholder.jpg'" [alt]="attraction.name" (error)="onImgError($event)">
                  <div class="card-overlay">
                    <button mat-mini-fab color="primary" (click)="viewAttraction(attraction)">
                      <mat-icon>visibility</mat-icon>
                    </button>
                    <button mat-mini-fab color="accent" (click)="editAttraction(attraction)">
                      <mat-icon>edit</mat-icon>
                    </button>
                  </div>
                </div>
                <mat-card-content>
                  <div class="card-header">
                    <h3>{{ attraction.name }}</h3>
                    <span class="category-badge" [ngClass]="attraction.category">
                      {{ getCategoryLabel(attraction.category) }}
                    </span>
                  </div>
                  <p class="card-description">{{ attraction.description | slice:0:100 }}...</p>
                  <div class="card-info">
                    <div class="rating-info">
                      <mat-icon class="star-icon">star</mat-icon>
                      <span>{{ attraction.rating || 0 | number:'1.1-1' }}</span>
                      <span class="rating-count">({{ attraction.reviewCount || 0 }})</span>
                    </div>
                    <div class="location-info">
                      <mat-icon class="location-icon">place</mat-icon>
                      <span>{{ attraction.location?.city }}</span>
                    </div>
                  </div>
                  <div class="card-status">
                    <span class="status-badge" [ngClass]="attraction.isActive ? 'active' : 'inactive'">
                      {{ attraction.isActive ? 'Active' : 'Inactive' }}
                    </span>
                    <span *ngIf="attraction.featured" class="status-badge featured">
                      Featured
                    </span>
                  </div>
                </mat-card-content>
              </mat-card>
            </div>
          </div>
        </mat-card-content>
      </mat-card>

      <!-- Loading Spinner -->
      <div *ngIf="loading" class="loading-container">
        <mat-spinner diameter="50"></mat-spinner>
        <p>Loading attractions...</p>
      </div>

      <!-- Empty State -->
      <div *ngIf="!loading && dataSource.data.length === 0" class="empty-state">
        <mat-icon class="empty-icon">place</mat-icon>
        <h2>No attractions found</h2>
        <p>Start by adding your first tourist attraction</p>
        <button mat-raised-button color="primary" (click)="openCreateDialog()">
          <mat-icon>add</mat-icon>
          Add First Attraction
        </button>
      </div>
    </div>
  `,
  styles: [`
    .attractions-container {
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

    .header-actions {
      display: flex;
      gap: 12px;
    }

    .filters-card {
      margin-bottom: 24px;
    }

    .filters-row {
      display: flex;
      gap: 16px;
      align-items: center;
      flex-wrap: wrap;
    }

    .search-field {
      flex: 1;
      min-width: 300px;
    }

    .table-card {
      margin-bottom: 24px;
    }

    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 16px;
    }

    .results-count {
      color: var(--medium-gray);
      font-size: 14px;
    }

    .table-container {
      overflow-x: auto;
    }

    .attractions-table {
      width: 100%;
      background: white;
    }

    .attraction-image {
      width: 60px;
      height: 60px;
      border-radius: 8px;
      overflow: hidden;
    }

    .attraction-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .attraction-name .name-primary {
      font-weight: 500;
      color: var(--dark-gray);
    }

    .attraction-name .name-secondary {
      font-size: 12px;
      color: var(--medium-gray);
      margin-top: 2px;
    }

    .category-badge {
      padding: 4px 8px;
      border-radius: 12px;
      font-size: 11px;
      font-weight: 500;
      text-transform: uppercase;
    }

    .category-badge.historical {
      background: rgba(59, 130, 246, 0.1);
      color: #3b82f6;
    }

    .category-badge.archaeological {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .category-badge.religious {
      background: rgba(139, 92, 246, 0.1);
      color: #8b5cf6;
    }

    .category-badge.cultural {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .category-badge.natural {
      background: rgba(34, 197, 94, 0.1);
      color: #22c55e;
    }

    .location-info {
      display: flex;
      align-items: center;
      gap: 4px;
      font-size: 14px;
      color: var(--medium-gray);
    }

    .location-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .rating-info {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .rating-stars {
      display: flex;
      align-items: center;
      gap: 4px;
      color: #f59e0b;
    }

    .star-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }

    .rating-count {
      font-size: 12px;
      color: var(--medium-gray);
    }

    .status-badges {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .status-badge {
      padding: 2px 6px;
      border-radius: 8px;
      font-size: 10px;
      font-weight: 500;
      text-transform: uppercase;
      text-align: center;
    }

    .status-badge.active {
      background: rgba(16, 185, 129, 0.1);
      color: #10b981;
    }

    .status-badge.inactive {
      background: rgba(107, 114, 128, 0.1);
      color: #6b7280;
    }

    .status-badge.featured {
      background: rgba(245, 158, 11, 0.1);
      color: #f59e0b;
    }

    .action-buttons {
      display: flex;
      gap: 4px;
    }

    .table-row {
      cursor: pointer;
      transition: background-color 0.2s ease;
    }

    .table-row:hover {
      background-color: rgba(26, 54, 93, 0.05);
    }

    .grid-container {
      margin-top: 16px;
    }

    .attractions-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 24px;
    }

    .attraction-card {
      transition: transform 0.2s ease, box-shadow 0.2s ease;
      cursor: pointer;
    }

    .attraction-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .card-image {
      position: relative;
      height: 200px;
      overflow: hidden;
    }

    .card-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .card-overlay {
      position: absolute;
      top: 8px;
      right: 8px;
      display: flex;
      gap: 8px;
      opacity: 0;
      transition: opacity 0.2s ease;
    }

    .attraction-card:hover .card-overlay {
      opacity: 1;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 8px;
    }

    .card-header h3 {
      margin: 0;
      font-size: 16px;
      font-weight: 600;
      color: var(--nile-blue);
      flex: 1;
    }

    .card-description {
      color: var(--medium-gray);
      font-size: 14px;
      line-height: 1.4;
      margin: 0 0 12px 0;
    }

    .card-info {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }

    .card-status {
      display: flex;
      gap: 8px;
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

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 80px 20px;
      text-align: center;
    }

    .empty-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: var(--light-gray);
      margin-bottom: 16px;
    }

    .empty-state h2 {
      margin: 0 0 8px 0;
      color: var(--dark-gray);
    }

    .empty-state p {
      margin: 0 0 24px 0;
      color: var(--medium-gray);
    }

    @media (max-width: 768px) {
      .page-header {
        flex-direction: column;
        gap: 16px;
      }

      .header-actions {
        width: 100%;
        justify-content: flex-end;
      }

      .filters-row {
        flex-direction: column;
        align-items: stretch;
      }

      .search-field {
        min-width: auto;
      }

      .table-header {
        flex-direction: column;
        gap: 12px;
        align-items: stretch;
      }

      .attractions-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class AttractionsComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  loading = true;
  viewMode: 'table' | 'grid' = 'table';

  dataSource = new MatTableDataSource<Attraction>([]);
  selection = new SelectionModel<Attraction>(true, []);

  displayedColumns: string[] = ['select', 'image', 'name', 'category', 'location', 'rating', 'status', 'actions'];

  // Form controls for filters
  searchControl = new FormControl('');
  categoryControl = new FormControl('');
  statusControl = new FormControl('');
  featuredControl = new FormControl('');

  categories = [
    { value: AttractionCategory.HISTORICAL, label: 'Historical' },
    { value: AttractionCategory.ARCHAEOLOGICAL, label: 'Archaeological' },
    { value: AttractionCategory.RELIGIOUS, label: 'Religious' },
    { value: AttractionCategory.CULTURAL, label: 'Cultural' },
    { value: AttractionCategory.NATURAL, label: 'Natural' },
    { value: AttractionCategory.MUSEUM, label: 'Museum' },
    { value: AttractionCategory.MONUMENT, label: 'Monument' },
    { value: AttractionCategory.TOMB, label: 'Tomb' },
    { value: AttractionCategory.TEMPLE, label: 'Temple' }
  ];

  constructor(
    private tourismService: TourismService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    this.loadAttractions();
    this.setupFilters();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  private loadAttractions(): void {
    this.loading = true;

    this.tourismService.getAll<Attraction>('attractions')
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (attractions) => {
          this.dataSource.data = attractions;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading attractions:', error);
          this.loading = false;
          this.snackBar.open('Error loading attractions', 'Close', { duration: 3000 });
        }
      });
  }

  private setupFilters(): void {
    // Search filter
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destroy$)
      )
      .subscribe(() => this.applyFilters());

    // Other filters
    this.categoryControl.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.applyFilters());

    this.statusControl.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.applyFilters());

    this.featuredControl.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => this.applyFilters());
  }

  private applyFilters(): void {
    const filters: SearchFilters = {
      query: this.searchControl.value || undefined,
      category: this.categoryControl.value || undefined,
      isActive: this.statusControl.value ? this.statusControl.value === 'true' : undefined,
      featured: this.featuredControl.value ? this.featuredControl.value === 'true' : undefined
    };

    this.tourismService.search<Attraction>('attractions', filters)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          this.dataSource.data = response.data;
        },
        error: (error) => {
          console.error('Error filtering attractions:', error);
        }
      });
  }

  clearFilters(): void {
    this.searchControl.setValue('');
    this.categoryControl.setValue('');
    this.statusControl.setValue('');
    this.featuredControl.setValue('');
  }

  changeViewMode(event: MatButtonToggleChange) {
    this.viewMode = event.value as 'table' | 'grid';
  }

  getCategoryLabel(category: AttractionCategory): string {
    const categoryItem = this.categories.find(c => c.value === category);
    return categoryItem ? categoryItem.label : category;
  }

  // Selection methods
  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  masterToggle(): void {
    this.isAllSelected() ?
      this.selection.clear() :
      this.dataSource.data.forEach(row => this.selection.select(row));
  }

  // CRUD operations
  openCreateDialog(): void {
    // TODO: Implement create dialog
    this.snackBar.open('Create attraction dialog - Coming soon!', 'Close', { duration: 3000 });
  }

  viewAttraction(attraction: Attraction): void {
    // TODO: Implement view dialog
    this.snackBar.open(`Viewing ${attraction.name}`, 'Close', { duration: 2000 });
  }

  editAttraction(attraction: Attraction): void {
    // TODO: Implement edit dialog
    this.snackBar.open(`Editing ${attraction.name}`, 'Close', { duration: 2000 });
  }

  deleteAttraction(attraction: Attraction): void {
    // TODO: Implement delete confirmation
    this.snackBar.open(`Delete ${attraction.name} - Coming soon!`, 'Close', { duration: 3000 });
  }

  bulkDelete(): void {
    if (this.selection.selected.length === 0) return;

    // TODO: Implement bulk delete confirmation
    this.snackBar.open(`Bulk delete ${this.selection.selected.length} items - Coming soon!`, 'Close', { duration: 3000 });
  }

  exportData(): void {
    this.tourismService.exportData('attractions')
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data) => {
          const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
          const url = window.URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.href = url;
          link.download = 'attractions-export.json';
          link.click();
          window.URL.revokeObjectURL(url);
          this.snackBar.open('Data exported successfully', 'Close', { duration: 3000 });
        },
        error: (error) => {
          console.error('Export error:', error);
          this.snackBar.open('Error exporting data', 'Close', { duration: 3000 });
        }
      });
  }

  importData(): void {
    // TODO: Implement import dialog
    this.snackBar.open('Import data dialog - Coming soon!', 'Close', { duration: 3000 });
  }

  onImgError(event: Event) {
    const element = event.target as HTMLImageElement | null;
    if (element) {
      element.src = 'assets/images/placeholder.jpg';
    }
  }
}
