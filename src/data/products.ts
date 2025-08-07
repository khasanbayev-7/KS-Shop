import { Product, Category } from '../types';

export const categories: Category[] = [
  { id: 'electronics', name: 'Electronics', icon: 'Smartphone', productCount: 45 },
  { id: 'fashion', name: 'Fashion', icon: 'Shirt', productCount: 32 },
  { id: 'home', name: 'Home & Garden', icon: 'Home', productCount: 28 },
  { id: 'sports', name: 'Sports & Outdoors', icon: 'Dumbbell', productCount: 19 },
  { id: 'books', name: 'Books', icon: 'Book', productCount: 67 },
  { id: 'automotive', name: 'Automotive', icon: 'Car', productCount: 23 },
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'electronics',
    description: 'Experience superior sound quality with active noise cancellation and 30-hour battery life.',
    rating: 4.8,
    reviewCount: 324,
    inStock: true,
    features: ['Active Noise Cancellation', '30-hour battery', 'Quick charge', 'Premium materials'],
    specifications: {
      'Driver Size': '40mm',
      'Frequency Response': '20Hz - 40kHz',
      'Battery Life': '30 hours',
      'Weight': '250g'
    }
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: 249.99,
    image: 'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'electronics',
    description: 'Track your fitness goals with GPS, heart rate monitoring, and 7-day battery life.',
    rating: 4.6,
    reviewCount: 567,
    inStock: true,
    features: ['GPS Tracking', 'Heart Rate Monitor', '7-day battery', 'Waterproof'],
    specifications: {
      'Display': '1.4" AMOLED',
      'Battery': '7 days',
      'Water Resistance': '5ATM',
      'Connectivity': 'Bluetooth 5.0'
    }
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    price: 29.99,
    originalPrice: 39.99,
    image: 'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/1183266/pexels-photo-1183266.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'fashion',
    description: 'Sustainable and comfortable organic cotton t-shirt in various colors.',
    rating: 4.4,
    reviewCount: 189,
    inStock: true,
    features: ['100% Organic Cotton', 'Sustainable', 'Soft & Comfortable', 'Machine Washable'],
    specifications: {
      'Material': '100% Organic Cotton',
      'Fit': 'Regular',
      'Care': 'Machine Wash Cold',
      'Origin': 'Fair Trade Certified'
    }
  },
  {
    id: '4',
    name: 'Modern Table Lamp',
    price: 79.99,
    image: 'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/1090638/pexels-photo-1090638.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'home',
    description: 'Minimalist design table lamp with adjustable brightness and USB charging port.',
    rating: 4.7,
    reviewCount: 143,
    inStock: true,
    features: ['Adjustable Brightness', 'USB Charging Port', 'Touch Control', 'Energy Efficient LED'],
    specifications: {
      'Light Type': 'LED',
      'Power': '12W',
      'Dimensions': '15" x 8"',
      'Material': 'Aluminum & Fabric'
    }
  },
  {
    id: '5',
    name: 'Professional Camera',
    price: 899.99,
    originalPrice: 1199.99,
    image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'electronics',
    description: 'High-resolution mirrorless camera with 4K video recording capabilities.',
    rating: 4.9,
    reviewCount: 89,
    inStock: false,
    features: ['24MP Sensor', '4K Video', 'Image Stabilization', 'WiFi & Bluetooth'],
    specifications: {
      'Sensor': '24.2MP APS-C',
      'Video': '4K at 30fps',
      'ISO Range': '100-25600',
      'Weight': '503g'
    }
  },
  {
    id: '6',
    name: 'Yoga Mat Premium',
    price: 49.99,
    image: 'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=500',
    images: [
      'https://images.pexels.com/photos/3822906/pexels-photo-3822906.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    category: 'sports',
    description: 'Non-slip premium yoga mat with excellent grip and cushioning.',
    rating: 4.5,
    reviewCount: 234,
    inStock: true,
    features: ['Non-slip Surface', 'Extra Thick', 'Eco-friendly', 'Carrying Strap'],
    specifications: {
      'Thickness': '6mm',
      'Dimensions': '72" x 24"',
      'Material': 'TPE',
      'Weight': '2.5lbs'
    }
  },
];