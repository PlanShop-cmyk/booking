
export interface Hotel {
  id: number;
  name: string;
  city: string;
  pricePerNight: number;
  rating: number;
  reviews: number;
  distance: number;
  imageUrl: string;
  amenities: Amenity[];
}

export type Amenity = 'wifi' | 'parking' | 'breakfast' | 'elevator' | 'haram_nearby';

export interface SearchCriteria {
  destination: string;
  checkIn: string;
  checkOut: string;
  guests: number;
}

export interface Filters {
  priceRange: [number, number];
  rating: number;
  amenities: Amenity[];
}
