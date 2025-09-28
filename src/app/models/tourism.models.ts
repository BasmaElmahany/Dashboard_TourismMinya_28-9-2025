// Tourism Data Models for Angular Admin Dashboard

export interface BaseModel {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
  featured: boolean;
}

export interface Attraction extends BaseModel {
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  category: AttractionCategory;
  location: Location;
  images: string[];
  rating: number;
  reviewCount: number;
  openingHours: OpeningHours;
  ticketPrice: TicketPrice;
  facilities: string[];
  historicalPeriod?: string;
  significance: string;
  significanceAr: string;
  visitDuration: string;
  bestTimeToVisit: string;
  accessibility: AccessibilityInfo;
  contactInfo: ContactInfo;
  viewCount: number;
}

export interface Hotel extends BaseModel {
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  starRating: number;
  location: Location;
  images: string[];
  amenities: string[];
  roomTypes: RoomType[];
  priceRange: PriceRange;
  contactInfo: ContactInfo;
  checkInTime: string;
  checkOutTime: string;
  policies: HotelPolicy[];
  rating: number;
  reviewCount: number;
  bookingUrl?: string;
}

export interface Restaurant extends BaseModel {
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  cuisineType: CuisineType[];
  location: Location;
  images: string[];
  priceRange: PriceRange;
  openingHours: OpeningHours;
  specialties: string[];
  specialtiesAr: string[];
  contactInfo: ContactInfo;
  rating: number;
  reviewCount: number;
  hasDelivery: boolean;
  hasReservation: boolean;
  menuUrl?: string;
}

export interface Event extends BaseModel {
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  category: EventCategory;
  startDate: Date;
  endDate: Date;
  location: Location;
  images: string[];
  organizer: string;
  contactInfo: ContactInfo;
  ticketPrice: TicketPrice;
  capacity: number;
  registeredCount: number;
  requirements: string[];
  requirementsAr: string[];
  status: EventStatus;
  tags: string[];
}

export interface Itinerary extends BaseModel {
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  duration: string;
  difficulty: DifficultyLevel;
  groupSize: GroupSize;
  price: TicketPrice;
  includes: string[];
  includesAr: string[];
  excludes: string[];
  excludesAr: string[];
  schedule: ItineraryDay[];
  bestTime: string[];
  requirements: string[];
  requirementsAr: string[];
  images: string[];
  rating: number;
  reviewCount: number;
  bookingInfo: ContactInfo;
}

export interface BlogPost extends BaseModel {
  title: string;
  titleAr: string;
  content: string;
  contentAr: string;
  excerpt: string;
  excerptAr: string;
  author: Author;
  category: BlogCategory;
  tags: string[];
  images: string[];
  readingTime: number;
  viewCount: number;
  publishedAt?: Date;
  status: PublishStatus;
  seoTitle?: string;
  seoDescription?: string;
  relatedPosts?: string[];
}

// Supporting Interfaces
export interface Location {
  address: string;
  addressAr: string;
  city: string;
  governorate: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  nearbyLandmarks: string[];
}

export interface OpeningHours {
  monday: DaySchedule;
  tuesday: DaySchedule;
  wednesday: DaySchedule;
  thursday: DaySchedule;
  friday: DaySchedule;
  saturday: DaySchedule;
  sunday: DaySchedule;
  holidays?: string;
}

export interface DaySchedule {
  isOpen: boolean;
  openTime?: string;
  closeTime?: string;
  breaks?: TimeSlot[];
}

export interface TimeSlot {
  start: string;
  end: string;
}

export interface TicketPrice {
  adult: number;
  child: number;
  student: number;
  senior: number;
  group?: number;
  currency: string;
  notes?: string;
  notesAr?: string;
}

export interface PriceRange {
  min: number;
  max: number;
  currency: string;
  description?: string;
  descriptionAr?: string;
}

export interface AccessibilityInfo {
  wheelchairAccessible: boolean;
  hasElevator: boolean;
  hasAudioGuide: boolean;
  hasBrailleSignage: boolean;
  notes?: string;
  notesAr?: string;
}

export interface ContactInfo {
  phone?: string;
  email?: string;
  website?: string;
  socialMedia?: SocialMedia;
}

export interface SocialMedia {
  facebook?: string;
  instagram?: string;
  twitter?: string;
  youtube?: string;
}

export interface RoomType {
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  capacity: number;
  pricePerNight: number;
  amenities: string[];
  images: string[];
}

export interface HotelPolicy {
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  titleAr: string;
  activities: Activity[];
  meals: string[];
  accommodation?: string;
}

export interface Activity {
  time: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  location: string;
  duration: string;
}

export interface GroupSize {
  min: number;
  max: number;
  optimal: number;
}

export interface Author {
  name: string;
  nameAr: string;
  bio: string;
  bioAr: string;
  avatar?: string;
  email: string;
  socialMedia?: SocialMedia;
}

// Enums
export enum AttractionCategory {
  HISTORICAL = 'historical',
  ARCHAEOLOGICAL = 'archaeological',
  RELIGIOUS = 'religious',
  CULTURAL = 'cultural',
  NATURAL = 'natural',
  MUSEUM = 'museum',
  MONUMENT = 'monument',
  TOMB = 'tomb',
  TEMPLE = 'temple'
}

export enum CuisineType {
  EGYPTIAN = 'egyptian',
  MIDDLE_EASTERN = 'middle_eastern',
  MEDITERRANEAN = 'mediterranean',
  INTERNATIONAL = 'international',
  SEAFOOD = 'seafood',
  VEGETARIAN = 'vegetarian',
  FAST_FOOD = 'fast_food',
  TRADITIONAL = 'traditional'
}

export enum EventCategory {
  CULTURAL = 'cultural',
  FESTIVAL = 'festival',
  RELIGIOUS = 'religious',
  EDUCATIONAL = 'educational',
  ENTERTAINMENT = 'entertainment',
  SPORTS = 'sports',
  EXHIBITION = 'exhibition',
  CONFERENCE = 'conference'
}

export enum EventStatus {
  UPCOMING = 'upcoming',
  ONGOING = 'ongoing',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  POSTPONED = 'postponed'
}

export enum DifficultyLevel {
  EASY = 'easy',
  MODERATE = 'moderate',
  CHALLENGING = 'challenging',
  EXPERT = 'expert'
}

export enum BlogCategory {
  TRAVEL_TIPS = 'travel_tips',
  CULTURAL_HERITAGE = 'cultural_heritage',
  HISTORICAL_STORIES = 'historical_stories',
  LOCAL_CUISINE = 'local_cuisine',
  EVENTS_NEWS = 'events_news',
  PHOTOGRAPHY = 'photography',
  GUIDES = 'guides'
}

export enum PublishStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  ARCHIVED = 'archived',
  SCHEDULED = 'scheduled'
}

// Utility Types
export type ContentType = 'attractions' | 'hotels' | 'restaurants' | 'events' | 'itineraries' | 'blogPosts';

export interface SearchFilters {
  query?: string;
  category?: string;
  location?: string;
  priceRange?: PriceRange;
  rating?: number;
  isActive?: boolean;
  featured?: boolean;
  dateRange?: {
    start: Date;
    end: Date;
  };
}

export interface SortOptions {
  field: string;
  direction: 'asc' | 'desc';
}

export interface PaginationOptions {
  page: number;
  limit: number;
  total?: number;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  pagination?: PaginationOptions;
}

export interface Statistics {
  attractions: {
    total: number;
    active: number;
    featured: number;
    recent: number;
  };
  hotels: {
    total: number;
    active: number;
    featured: number;
    recent: number;
  };
  restaurants: {
    total: number;
    active: number;
    featured: number;
    recent: number;
  };
  events: {
    total: number;
    active: number;
    upcoming: number;
    recent: number;
  };
  itineraries: {
    total: number;
    active: number;
    featured: number;
    recent: number;
  };
  blogPosts: {
    total: number;
    published: number;
    draft: number;
    recent: number;
  };
  totalViews: number;
  totalRatings: number;
  averageRating: number;
}

// Form Models
export interface AttractionForm {
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  category: AttractionCategory;
  location: Partial<Location>;
  images: string[];
  openingHours: Partial<OpeningHours>;
  ticketPrice: Partial<TicketPrice>;
  facilities: string[];
  historicalPeriod: string;
  significance: string;
  significanceAr: string;
  visitDuration: string;
  bestTimeToVisit: string;
  accessibility: Partial<AccessibilityInfo>;
  contactInfo: Partial<ContactInfo>;
  isActive: boolean;
  featured: boolean;
}

// Validation Functions
export function validateAttraction(attraction: Partial<AttractionForm>): string[] {
  const errors: string[] = [];
  
  if (!attraction.name?.trim()) {
    errors.push('Name is required');
  }
  
  if (!attraction.nameAr?.trim()) {
    errors.push('Arabic name is required');
  }
  
  if (!attraction.description?.trim()) {
    errors.push('Description is required');
  }
  
  if (!attraction.category) {
    errors.push('Category is required');
  }
  
  if (!attraction.location?.address?.trim()) {
    errors.push('Address is required');
  }
  
  return errors;
}

export function createEmptyAttraction(): AttractionForm {
  return {
    name: '',
    nameAr: '',
    description: '',
    descriptionAr: '',
    category: AttractionCategory.HISTORICAL,
    location: {
      address: '',
      addressAr: '',
      city: 'Minya',
      governorate: 'Minya',
      coordinates: { latitude: 28.1099, longitude: 30.7503 },
      nearbyLandmarks: []
    },
    images: [],
    openingHours: {
      monday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      tuesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      wednesday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      thursday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      friday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      saturday: { isOpen: true, openTime: '09:00', closeTime: '17:00' },
      sunday: { isOpen: true, openTime: '09:00', closeTime: '17:00' }
    },
    ticketPrice: {
      adult: 0,
      child: 0,
      student: 0,
      senior: 0,
      currency: 'EGP'
    },
    facilities: [],
    historicalPeriod: '',
    significance: '',
    significanceAr: '',
    visitDuration: '',
    bestTimeToVisit: '',
    accessibility: {
      wheelchairAccessible: false,
      hasElevator: false,
      hasAudioGuide: false,
      hasBrailleSignage: false
    },
    contactInfo: {},
    isActive: true,
    featured: false
  };
}
