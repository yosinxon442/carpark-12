export interface CarPark {
  id: string;
  name: string;
  address: string;
  region: string;
  pricePerHour: number;
  totalSpots: number;
  availableSpots: number;
  rating: number;
  coordinates: {
    lat: number;
    lng: number;
  };
  features: string[];
  images: string[];
  description: string;
}

export interface BookingHistory {
  id: string;
  carParkId: string;
  carParkName: string;
  date: string;
  duration: number;
  totalPrice: number;
  paymentMethod: 'card' | 'cash';
  status: 'completed' | 'active' | 'cancelled';
}

export interface Translations {
  [key: string]: {
    [key: string]: string;
  };
}