export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  images: string[];
  category: string;
  description: string;
  features: string[];
  rating: number;
  reviews: number;
  inStock: boolean;
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: '1',
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop',
    productCount: 156
  },
  {
    id: '2',
    name: 'Fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop',
    productCount: 234
  },
  {
    id: '3',
    name: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    productCount: 89
  },
  {
    id: '4',
    name: 'Sports',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop',
    productCount: 67
  }
];

export const products: Product[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    price: 79.99,
    originalPrice: 99.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop'
    ],
    category: 'Electronics',
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
    features: ['Active Noise Cancellation', '30-hour battery', 'Quick charge', 'Premium sound quality'],
    rating: 4.5,
    reviews: 128,
    inStock: true,
    badge: 'Sale'
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    price: 199.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&h=400&fit=crop'
    ],
    category: 'Electronics',
    description: 'Advanced fitness tracking with heart rate monitoring, GPS, and smartphone integration.',
    features: ['Heart Rate Monitor', 'GPS Tracking', 'Water Resistant', '7-day battery'],
    rating: 4.7,
    reviews: 89,
    inStock: true,
    badge: 'New'
  },
  {
    id: '3',
    name: 'Designer Leather Jacket',
    price: 299.99,
    originalPrice: 399.99,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1520975954732-35dd22299614?w=400&h=400&fit=crop'
    ],
    category: 'Fashion',
    description: 'Premium genuine leather jacket with modern design and comfortable fit.',
    features: ['Genuine Leather', 'Modern Design', 'Multiple Sizes', 'Premium Quality'],
    rating: 4.3,
    reviews: 45,
    inStock: true,
    badge: 'Sale'
  },
  {
    id: '4',
    name: 'Ergonomic Office Chair',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1541558869434-2840d308329a?w=400&h=400&fit=crop'
    ],
    category: 'Home & Garden',
    description: 'Comfortable ergonomic office chair with lumbar support and adjustable height.',
    features: ['Ergonomic Design', 'Lumbar Support', 'Adjustable Height', 'Premium Materials'],
    rating: 4.6,
    reviews: 67,
    inStock: true
  },
  {
    id: '5',
    name: 'Professional Running Shoes',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop'
    ],
    category: 'Sports',
    description: 'High-performance running shoes with advanced cushioning and breathable design.',
    features: ['Advanced Cushioning', 'Breathable Material', 'Lightweight', 'Durable Sole'],
    rating: 4.4,
    reviews: 92,
    inStock: true
  },
  {
    id: '6',
    name: 'Vintage Sunglasses',
    price: 89.99,
    originalPrice: 119.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
    images: [
      'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400&h=400&fit=crop'
    ],
    category: 'Fashion',
    description: 'Classic vintage-style sunglasses with UV protection and premium frames.',
    features: ['UV Protection', 'Vintage Design', 'Premium Frames', 'Comfortable Fit'],
    rating: 4.2,
    reviews: 34,
    inStock: true,
    badge: 'Sale'
  }
];

export const featuredProducts = products.slice(0, 4);