import { CarPark } from '../types';

export const carParks: CarPark[] = [
  {
    id: '1',
    name: 'Toshkent Markaziy Car Park',
    address: 'Amir Temur ko\'chasi 10, Toshkent',
    region: 'Toshkent',
    pricePerHour: 5000,
    totalSpots: 200,
    availableSpots: 45,
    rating: 4.8,
    coordinates: { lat: 41.2995, lng: 69.2401 },
    features: ['24/7', 'Xavfsizlik kamerasi', 'Yoritilgan', 'Avtomobil yuvish'],
    images: [
      'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg',
      'https://images.pexels.com/photos/753876/pexels-photo-753876.jpeg'
    ],
    description: 'Toshkent markazida joylashgan zamonaviy car park. 24 soat xizmat ko\'rsatadi.'
  },
  {
    id: '2',
    name: 'Samarqand Premium Parking',
    address: 'Registon maydon yonida, Samarqand',
    region: 'Samarqand',
    pricePerHour: 4000,
    totalSpots: 150,
    availableSpots: 78,
    rating: 4.6,
    coordinates: { lat: 39.6270, lng: 66.9750 },
    features: ['Registon yaqinida', 'Xavfsizlik', 'Yoritilgan'],
    images: [
      'https://images.pexels.com/photos/2955376/pexels-photo-2955376.jpeg',
      'https://images.pexels.com/photos/1004409/pexels-photo-1004409.jpeg'
    ],
    description: 'Samarqand markazida, Registon majmuasi yaqinida joylashgan car park.'
  },
  {
    id: '3',
    name: 'Buxoro Tarixi Car Park',
    address: 'Lyabi Hauz yonida, Buxoro',
    region: 'Buxoro',
    pricePerHour: 3500,
    totalSpots: 100,
    availableSpots: 23,
    rating: 4.4,
    coordinates: { lat: 39.7767, lng: 64.4286 },
    features: ['Tarihi joy yaqinida', 'Xavfsizlik', 'Qulay joylashuv'],
    images: [
      'https://images.pexels.com/photos/13865/pexels-photo-13865.jpeg',
      'https://images.pexels.com/photos/619418/pexels-photo-619418.jpeg'
    ],
    description: 'Buxoro shahar markazida, Lyabi Hauz yaqinida joylashgan car park.'
  },
  {
    id: '4',
    name: 'Andijon Savdo Car Park',
    address: 'Babur ko\'chasi 25, Andijon',
    region: 'Andijon',
    pricePerHour: 3000,
    totalSpots: 80,
    availableSpots: 34,
    rating: 4.2,
    coordinates: { lat: 40.7821, lng: 72.3442 },
    features: ['Savdo markazi yonida', 'Xavfsizlik', 'Arzon narx'],
    images: [
      'https://images.pexels.com/photos/1004409/pexels-photo-1004409.jpeg',
      'https://images.pexels.com/photos/164634/pexels-photo-164634.jpeg'
    ],
    description: 'Andijon shahrida joylashgan qulay va arzon car park.'
  },
  {
    id: '5',
    name: 'Namangan Business Park',
    address: 'Uychi ko\'chasi 15, Namangan',
    region: 'Namangan',
    pricePerHour: 3500,
    totalSpots: 120,
    availableSpots: 67,
    rating: 4.5,
    coordinates: { lat: 40.9983, lng: 71.6726 },
    features: ['Business markaz', 'Premium xizmat', 'Xavfsizlik'],
    images: [
      'https://images.pexels.com/photos/2955376/pexels-photo-2955376.jpeg',
      'https://images.pexels.com/photos/753876/pexels-photo-753876.jpeg'
    ],
    description: 'Namangan shahrida joylashgan biznes markaz car park.'
  }
];

export const regions = [
  'Toshkent',
  'Toshkent viloyati',
  'Samarqand',
  'Buxoro',
  'Andijon',
  'Farg\'ona',
  'Namangan',
  'Qashqadaryo',
  'Surxondaryo',
  'Navoiy',
  'Jizzax',
  'Sirdaryo',
  'Xorazm',
  'Qoraqalpog\'iston'
];