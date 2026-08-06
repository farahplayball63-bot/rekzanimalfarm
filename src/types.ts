export type LivestockCategory = 'cows' | 'sheep' | 'goats' | 'fattening';

export interface LivestockItem {
  id: string;
  name: string;
  localBreedName: string;
  category: LivestockCategory;
  typeLabel: string;
  image: string;
  secondaryImages?: string[];
  priceGHS: number;
  weightKg: number;
  ageMonths: number;
  diet: string;
  healthStatus: string;
  originLocation: string;
  description: string;
  keyFeatures: string[];
  purpose: ('meat' | 'breeding' | 'fattening' | 'dairy')[];
  inStockQuantity: number;
  featured?: boolean;
}

export interface FarmService {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  image: string;
  benefits: string[];
}

export interface InquiryItem {
  livestock: LivestockItem;
  quantity: number;
  selectedPurpose: 'live_delivery' | 'slaughter_dressing' | 'fattening_boarding';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface QuoteFormData {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  eventDate?: string;
  specialInstructions?: string;
  deliveryMethod: 'pickup' | 'farm_delivery' | 'slaughter_and_deliver';
}
