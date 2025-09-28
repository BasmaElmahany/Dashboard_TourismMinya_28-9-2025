import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import {
  Attraction,
  Hotel,
  Restaurant,
  Event,
  Itinerary,
  BlogPost,
  Statistics,
  ContentType,
  SearchFilters,
  SortOptions,
  PaginationOptions,
  ApiResponse,
  AttractionCategory,
  CuisineType,
  EventCategory,
  EventStatus,
  DifficultyLevel,
  BlogCategory,
  PublishStatus
} from '../models/tourism.models';

@Injectable({
  providedIn: 'root'
})
export class TourismService {
  private readonly STORAGE_KEY = 'minya_tourism_admin_data';
  
  // Data subjects for reactive updates
  private attractionsSubject = new BehaviorSubject<Attraction[]>([]);
  private hotelsSubject = new BehaviorSubject<Hotel[]>([]);
  private restaurantsSubject = new BehaviorSubject<Restaurant[]>([]);
  private eventsSubject = new BehaviorSubject<Event[]>([]);
  private itinerariesSubject = new BehaviorSubject<Itinerary[]>([]);
  private blogPostsSubject = new BehaviorSubject<BlogPost[]>([]);
  
  // Public observables
  public attractions$ = this.attractionsSubject.asObservable();
  public hotels$ = this.hotelsSubject.asObservable();
  public restaurants$ = this.restaurantsSubject.asObservable();
  public events$ = this.eventsSubject.asObservable();
  public itineraries$ = this.itinerariesSubject.asObservable();
  public blogPosts$ = this.blogPostsSubject.asObservable();

  constructor() {
    this.loadInitialData();
  }

  // Generic CRUD Operations
  getAll<T>(type: ContentType): Observable<T[]> {
    const data = this.getDataFromStorage(type);
    return of(data).pipe(delay(300)); // Simulate API delay
  }

  getById<T>(type: ContentType, id: string): Observable<T | null> {
    const data = this.getDataFromStorage(type);
    const item = data.find((item: any) => item.id === id);
    return of(item || null).pipe(delay(200));
  }

  create<T>(type: ContentType, item: Omit<T, 'id' | 'createdAt' | 'updatedAt'>): Observable<T> {
    const newItem = {
      ...item,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    } as T;

    const data = this.getDataFromStorage(type);
    data.push(newItem);
    this.saveDataToStorage(type, data);
    this.updateSubject(type, data);

    return of(newItem).pipe(delay(300));
  }

  update<T>(type: ContentType, id: string, updates: Partial<T>): Observable<T | null> {
    const data = this.getDataFromStorage(type);
    const index = data.findIndex((item: any) => item.id === id);
    
    if (index === -1) {
      return of(null);
    }

    const updatedItem = {
      ...data[index],
      ...updates,
      updatedAt: new Date()
    };

    data[index] = updatedItem;
    this.saveDataToStorage(type, data);
    this.updateSubject(type, data);

    return of(updatedItem).pipe(delay(300));
  }

  delete(type: ContentType, id: string): Observable<boolean> {
    const data = this.getDataFromStorage(type);
    const index = data.findIndex((item: any) => item.id === id);
    
    if (index === -1) {
      return of(false);
    }

    data.splice(index, 1);
    this.saveDataToStorage(type, data);
    this.updateSubject(type, data);

    return of(true).pipe(delay(300));
  }

  // Bulk Operations
  bulkDelete(type: ContentType, ids: string[]): Observable<boolean> {
    const data = this.getDataFromStorage(type);
    const filteredData = data.filter((item: any) => !ids.includes(item.id));
    
    this.saveDataToStorage(type, filteredData);
    this.updateSubject(type, filteredData);

    return of(true).pipe(delay(500));
  }

  bulkUpdate<T>(type: ContentType, ids: string[], updates: Partial<T>): Observable<boolean> {
    const data = this.getDataFromStorage(type);
    
    data.forEach((item: any) => {
      if (ids.includes(item.id)) {
        Object.assign(item, updates, { updatedAt: new Date() });
      }
    });

    this.saveDataToStorage(type, data);
    this.updateSubject(type, data);

    return of(true).pipe(delay(500));
  }

  // Search and Filter
  search<T>(
    type: ContentType,
    filters: SearchFilters = {},
    sort: SortOptions = { field: 'createdAt', direction: 'desc' },
    pagination: PaginationOptions = { page: 1, limit: 10 }
  ): Observable<ApiResponse<T[]>> {
    let data = this.getDataFromStorage(type);

    // Apply filters
    if (filters.query) {
      const query = filters.query.toLowerCase();
      data = data.filter((item: any) =>
        item.name?.toLowerCase().includes(query) ||
        item.title?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query)
      );
    }

    if (filters.category) {
      data = data.filter((item: any) => item.category === filters.category);
    }

    if (filters.isActive !== undefined) {
      data = data.filter((item: any) => item.isActive === filters.isActive);
    }

    if (filters.featured !== undefined) {
      data = data.filter((item: any) => item.featured === filters.featured);
    }

    if (filters.rating) {
      data = data.filter((item: any) => item.rating >= filters.rating!);
    }

    // Apply sorting
    data.sort((a: any, b: any) => {
      const aValue = a[sort.field];
      const bValue = b[sort.field];
      
      if (sort.direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    // Apply pagination
    const total = data.length;
    const startIndex = (pagination.page - 1) * pagination.limit;
    const endIndex = startIndex + pagination.limit;
    const paginatedData = data.slice(startIndex, endIndex);

    const response: ApiResponse<T[]> = {
      data: paginatedData,
      success: true,
      pagination: {
        ...pagination,
        total
      }
    };

    return of(response).pipe(delay(400));
  }

  // Statistics
  getStatistics(): Observable<Statistics> {
    const attractions = this.getDataFromStorage('attractions');
    const hotels = this.getDataFromStorage('hotels');
    const restaurants = this.getDataFromStorage('restaurants');
    const events = this.getDataFromStorage('events');
    const itineraries = this.getDataFromStorage('itineraries');
    const blogPosts = this.getDataFromStorage('blogPosts');

    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const stats: Statistics = {
      attractions: {
        total: attractions.length,
        active: attractions.filter((a: any) => a.isActive).length,
        featured: attractions.filter((a: any) => a.featured).length,
        recent: attractions.filter((a: any) => new Date(a.createdAt) > weekAgo).length
      },
      hotels: {
        total: hotels.length,
        active: hotels.filter((h: any) => h.isActive).length,
        featured: hotels.filter((h: any) => h.featured).length,
        recent: hotels.filter((h: any) => new Date(h.createdAt) > weekAgo).length
      },
      restaurants: {
        total: restaurants.length,
        active: restaurants.filter((r: any) => r.isActive).length,
        featured: restaurants.filter((r: any) => r.featured).length,
        recent: restaurants.filter((r: any) => new Date(r.createdAt) > weekAgo).length
      },
      events: {
        total: events.length,
        active: events.filter((e: any) => e.isActive).length,
        upcoming: events.filter((e: any) => new Date(e.startDate) > now).length,
        recent: events.filter((e: any) => new Date(e.createdAt) > weekAgo).length
      },
      itineraries: {
        total: itineraries.length,
        active: itineraries.filter((i: any) => i.isActive).length,
        featured: itineraries.filter((i: any) => i.featured).length,
        recent: itineraries.filter((i: any) => new Date(i.createdAt) > weekAgo).length
      },
      blogPosts: {
        total: blogPosts.length,
        published: blogPosts.filter((b: any) => b.status === PublishStatus.PUBLISHED).length,
        draft: blogPosts.filter((b: any) => b.status === PublishStatus.DRAFT).length,
        recent: blogPosts.filter((b: any) => new Date(b.createdAt) > weekAgo).length
      },
      totalViews: [...attractions, ...blogPosts].reduce((sum: number, item: any) => sum + (item.viewCount || 0), 0),
      totalRatings: [...attractions, ...hotels, ...restaurants, ...itineraries].length,
      averageRating: this.calculateAverageRating([...attractions, ...hotels, ...restaurants, ...itineraries])
    };

    return of(stats).pipe(delay(300));
  }

  // Data Export/Import
  exportData(type?: ContentType): Observable<any> {
    if (type) {
      return of(this.getDataFromStorage(type));
    }

    const allData = {
      attractions: this.getDataFromStorage('attractions'),
      hotels: this.getDataFromStorage('hotels'),
      restaurants: this.getDataFromStorage('restaurants'),
      events: this.getDataFromStorage('events'),
      itineraries: this.getDataFromStorage('itineraries'),
      blogPosts: this.getDataFromStorage('blogPosts'),
      exportedAt: new Date().toISOString()
    };

    return of(allData);
  }

  importData(data: any, type?: ContentType): Observable<boolean> {
    try {
      if (type && data) {
        this.saveDataToStorage(type, data);
        this.updateSubject(type, data);
      } else if (data) {
        // Import all data
        Object.keys(data).forEach(key => {
          if (key !== 'exportedAt' && Array.isArray(data[key])) {
            this.saveDataToStorage(key as ContentType, data[key]);
            this.updateSubject(key as ContentType, data[key]);
          }
        });
      }
      return of(true);
    } catch (error) {
      console.error('Import error:', error);
      return of(false);
    }
  }

  // Private Methods
  private loadInitialData(): void {
    // Load existing data or create sample data
    if (!localStorage.getItem(this.STORAGE_KEY)) {
      this.createSampleData();
    }

    // Load data into subjects
    this.attractionsSubject.next(this.getDataFromStorage('attractions'));
    this.hotelsSubject.next(this.getDataFromStorage('hotels'));
    this.restaurantsSubject.next(this.getDataFromStorage('restaurants'));
    this.eventsSubject.next(this.getDataFromStorage('events'));
    this.itinerariesSubject.next(this.getDataFromStorage('itineraries'));
    this.blogPostsSubject.next(this.getDataFromStorage('blogPosts'));
  }

  private getDataFromStorage(type: ContentType): any[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      if (data) {
        const parsed = JSON.parse(data);
        return parsed[type] || [];
      }
    } catch (error) {
      console.error('Error loading data from storage:', error);
    }
    return [];
  }

  private saveDataToStorage(type: ContentType, data: any[]): void {
    try {
      const existingData = localStorage.getItem(this.STORAGE_KEY);
      const parsed = existingData ? JSON.parse(existingData) : {};
      parsed[type] = data;
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(parsed));
    } catch (error) {
      console.error('Error saving data to storage:', error);
    }
  }

  private updateSubject(type: ContentType, data: any[]): void {
    switch (type) {
      case 'attractions':
        this.attractionsSubject.next(data);
        break;
      case 'hotels':
        this.hotelsSubject.next(data);
        break;
      case 'restaurants':
        this.restaurantsSubject.next(data);
        break;
      case 'events':
        this.eventsSubject.next(data);
        break;
      case 'itineraries':
        this.itinerariesSubject.next(data);
        break;
      case 'blogPosts':
        this.blogPostsSubject.next(data);
        break;
    }
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private calculateAverageRating(items: any[]): number {
    const ratingsItems = items.filter(item => item.rating && item.rating > 0);
    if (ratingsItems.length === 0) return 0;
    
    const sum = ratingsItems.reduce((acc, item) => acc + item.rating, 0);
    return Math.round((sum / ratingsItems.length) * 10) / 10;
  }

  private createSampleData(): void {
    const sampleData = {
      attractions: [
        {
          id: 'attr_1',
          name: 'Beni Hassan Tombs',
          nameAr: 'مقابر بني حسن',
          description: 'Ancient Middle Kingdom tombs with well-preserved wall paintings',
          descriptionAr: 'مقابر المملكة الوسطى القديمة مع لوحات جدارية محفوظة جيداً',
          category: AttractionCategory.TOMB,
          location: {
            address: 'Beni Hassan, Minya',
            addressAr: 'بني حسن، المنيا',
            city: 'Minya',
            governorate: 'Minya',
            coordinates: { latitude: 27.9167, longitude: 30.8833 },
            nearbyLandmarks: ['Nile River', 'Speos Artemidos']
          },
          images: ['assets/images/beni-hassan-1.jpg', 'assets/images/beni-hassan-2.jpg'],
          rating: 4.5,
          reviewCount: 127,
          openingHours: {
            monday: { isOpen: true, openTime: '08:00', closeTime: '17:00' },
            tuesday: { isOpen: true, openTime: '08:00', closeTime: '17:00' },
            wednesday: { isOpen: true, openTime: '08:00', closeTime: '17:00' },
            thursday: { isOpen: true, openTime: '08:00', closeTime: '17:00' },
            friday: { isOpen: true, openTime: '08:00', closeTime: '17:00' },
            saturday: { isOpen: true, openTime: '08:00', closeTime: '17:00' },
            sunday: { isOpen: true, openTime: '08:00', closeTime: '17:00' }
          },
          ticketPrice: {
            adult: 60,
            child: 30,
            student: 30,
            senior: 30,
            currency: 'EGP'
          },
          facilities: ['Parking', 'Restrooms', 'Gift Shop', 'Guided Tours'],
          historicalPeriod: 'Middle Kingdom (2055-1650 BC)',
          significance: 'Important Middle Kingdom necropolis with unique wall paintings',
          significanceAr: 'جبانة مهمة من المملكة الوسطى مع لوحات جدارية فريدة',
          visitDuration: '2-3 hours',
          bestTimeToVisit: 'October to April',
          accessibility: {
            wheelchairAccessible: false,
            hasElevator: false,
            hasAudioGuide: true,
            hasBrailleSignage: false
          },
          contactInfo: {
            phone: '+20 86 2345678',
            email: 'info@benihasan.gov.eg'
          },
          viewCount: 1250,
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-09-20'),
          isActive: true,
          featured: true
        }
      ],
      hotels: [
        {
          id: 'hotel_1',
          name: 'Minya Palace Hotel',
          nameAr: 'فندق قصر المنيا',
          description: 'Luxury hotel in the heart of Minya with Nile views',
          descriptionAr: 'فندق فاخر في قلب المنيا مع إطلالة على النيل',
          starRating: 4,
          location: {
            address: 'Corniche El Nil, Minya',
            addressAr: 'كورنيش النيل، المنيا',
            city: 'Minya',
            governorate: 'Minya',
            coordinates: { latitude: 28.1099, longitude: 30.7503 },
            nearbyLandmarks: ['Nile River', 'Minya Museum']
          },
          images: ['assets/images/hotel-1.jpg', 'assets/images/hotel-2.jpg'],
          amenities: ['WiFi', 'Restaurant', 'Pool', 'Spa', 'Gym', 'Room Service'],
          roomTypes: [
            {
              name: 'Standard Room',
              nameAr: 'غرفة عادية',
              description: 'Comfortable room with city view',
              descriptionAr: 'غرفة مريحة مع إطلالة على المدينة',
              capacity: 2,
              pricePerNight: 800,
              amenities: ['AC', 'TV', 'WiFi', 'Minibar'],
              images: ['assets/images/room-standard.jpg']
            }
          ],
          priceRange: { min: 800, max: 2500, currency: 'EGP' },
          contactInfo: {
            phone: '+20 86 1234567',
            email: 'reservations@minyapalace.com',
            website: 'https://minyapalace.com'
          },
          checkInTime: '14:00',
          checkOutTime: '12:00',
          policies: [
            {
              title: 'Cancellation Policy',
              titleAr: 'سياسة الإلغاء',
              description: 'Free cancellation up to 24 hours before check-in',
              descriptionAr: 'إلغاء مجاني حتى 24 ساعة قبل تسجيل الوصول'
            }
          ],
          rating: 4.2,
          reviewCount: 89,
          createdAt: new Date('2024-02-01'),
          updatedAt: new Date('2024-09-15'),
          isActive: true,
          featured: true
        }
      ],
      restaurants: [],
      events: [],
      itineraries: [],
      blogPosts: []
    };

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(sampleData));
  }
}
