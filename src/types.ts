export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string; // 'furniture' | 'decor' | 'lighting' | 'textiles' | 'rugs'
  rooms: string[];  // 'bedroom' | 'living' | 'kitchen' | 'bathroom' | 'balcony' | 'workspace'
  styles: string[]; // 'minimal' | 'modern' | 'boho' | 'luxury' | 'scandinavian' | 'japanese' | 'dark' | 'traditional'
  budgetCategory: 'low' | 'medium' | 'high' | 'luxury'; // matches quiz slices
  lifestyles: string[]; // 'renter_friendly', 'space_saving', 'luxury', 'highly_portable', 'traditional'
  image: string;
  isBestSeller: boolean;
  rating: number;
  reviewCount: number;
  dimensions?: string;
  material?: string;
}

export interface Bundle {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice: number;
  image: string;
  roomType: string;
  stylePreference: string;
  productIds: string[];
}

export interface InspirationItem {
  id: string;
  title: string;
  description: string;
  image: string;
  beforeImage?: string;
  afterImage?: string;
  category: 'transformation' | 'inspiration' | 'small_space' | 'rental_friendly';
  room: string;
  style: string;
  likes: number;
  liked?: boolean;
  shopLookProductIds: string[];
}

export interface QuizResponse {
  homeType: string;
  userType: string;
  budget: string;
  style: string;
  room: string;
  name?: string;
  email?: string;
  whatsapp?: string;
  timestamp?: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  preferences: QuizResponse;
  timestamp: string;
  status: 'new' | 'contacted' | 'converted' | 'lost';
  notes?: string;
}

export interface SavedRoomDesign {
  id: string;
  name: string;
  style: string;
  room: string;
  items: {
    productId: string;
    x: number;
    y: number;
    scale: number;
  }[];
  timestamp: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  whatsapp: string;
  message: string;
  roomType: string;
  stylePreference: string;
  status: 'pending' | 'resolved';
  timestamp: string;
}

export interface NewsSubscriber {
  email: string;
  timestamp: string;
}
