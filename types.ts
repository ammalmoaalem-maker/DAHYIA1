
export interface Property {
  id: string;
  title: string;
  location: string;
  price: string;
  type: 'sale' | 'rent';
  category: 'apartment' | 'villa' | 'commercial' | 'land';
  beds: number;
  baths: number;
  area: number;
  description: string;
  images: string[];
  features: string[];
}

export interface Lead {
  name: string;
  email: string;
  phone: string;
  message: string;
  propertyId?: string;
}

export type Page = 'home' | 'listings' | 'property-details' | 'about' | 'contact';
