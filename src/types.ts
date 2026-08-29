export type PropertyType = 
  | 'All'
  | 'Single Family Villa'
  | 'Modern Penthouse'
  | 'Waterfront Estate'
  | 'Luxury Condo'
  | 'Architectural Masterpiece'
  | 'Historic Townhouse';

export type ListingStatus = 
  | 'For Sale'
  | 'New Listing'
  | 'Price Improved'
  | 'Pending'
  | 'Exclusive Off-Market';

export interface Agent {
  name: string;
  title: string;
  phone: string;
  email: string;
  avatar: string;
  rating: number;
  reviewsCount: number;
  licenseNumber: string;
  brokerage: string;
}

export interface NearbyPoint {
  name: string;
  type: 'school' | 'dining' | 'lifestyle' | 'transit' | 'beach';
  distance: string;
  rating?: number;
}

export interface FloorPlan {
  level: string;
  name: string;
  sqft: number;
  image: string;
  rooms: string[];
}

export interface VirtualRoom {
  id: string;
  name: string;
  image: string;
  description: string;
  hotspots?: { targetRoomId: string; title: string; x: number; y: number }[];
}

export interface Property {
  id: string;
  title: string;
  tagline: string;
  price: number;
  originalPrice?: number;
  propertyType: PropertyType;
  status: ListingStatus;
  isFeatured?: boolean;
  isVerified?: boolean;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  neighborhood: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  beds: number;
  baths: number;
  sqft: number;
  lotSizeAcres: number;
  yearBuilt: number;
  pricePerSqft: number;
  monthlyHoa: number;
  annualTaxes: number;
  garageSpaces: number;
  images: {
    url: string;
    caption: string;
    category: 'Exterior' | 'Living' | 'Master' | 'Kitchen' | 'Pool' | 'Aerial' | 'Amenities';
  }[];
  videoTourUrl?: string;
  virtualRooms: VirtualRoom[];
  floorPlans: FloorPlan[];
  amenities: string[];
  architecturalStyle: string;
  description: string;
  highlightPoints: string[];
  walkScore: number;
  transitScore: number;
  agent: Agent;
  nearbyPoints: NearbyPoint[];
  dateListed: string;
}

export interface SearchFilters {
  query: string;
  propertyType: PropertyType;
  minPrice: number;
  maxPrice: number;
  beds: number; // 0 = any
  baths: number; // 0 = any
  minSqft: number;
  maxSqft: number;
  yearBuiltMin: number;
  status: string; // 'All' or specific status
  selectedAmenities: string[];
  architecturalStyle: string;
  sortBy: 'recommended' | 'price-asc' | 'price-desc' | 'sqft-desc' | 'newest' | 'price-sqft';
}

export interface SavedItem {
  propertyId: string;
  notes: string;
  clientRating: 1 | 2 | 3 | 4 | 5;
  savedAt: string;
  category: 'Must See' | 'Second Choice' | 'Price Contingent';
}

export type Currency = 'USD' | 'EUR' | 'GBP' | 'CAD';
export type AreaUnit = 'sqft' | 'sqm';
