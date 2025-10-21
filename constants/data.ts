export interface FoodItem {
  id: string;
  name: string;
  description: string;
  price: number;
  rating: number;
  reviews: number;
  category: string;
  image: string;
  prepTime: string;
  calories: number;
}

export interface Order {
  id: string;
  date: string;
  items: FoodItem[];
  total: number;
  status: 'delivered' | 'processing' | 'cancelled';
}

export const categories = [
  { id: '1', name: 'All', icon: 'apps' },
  { id: '2', name: 'Pizza', icon: 'pizza' },
  { id: '3', name: 'Burger', icon: 'fast-food' },
  { id: '4', name: 'Sushi', icon: 'fish' },
  { id: '5', name: 'Dessert', icon: 'ice-cream' },
  { id: '6', name: 'Drinks', icon: 'cafe' },
];

export const foodItems: FoodItem[] = [
  {
    id: '1',
    name: 'Margherita Pizza',
    description: 'Classic Italian pizza with fresh mozzarella, tomatoes, and basil',
    price: 12.99,
    rating: 4.8,
    reviews: 234,
    category: 'Pizza',
    image: '🍕',
    prepTime: '20-30 min',
    calories: 850,
  },
  {
    id: '2',
    name: 'Cheeseburger Deluxe',
    description: 'Juicy beef patty with cheese, lettuce, tomato, and special sauce',
    price: 10.99,
    rating: 4.6,
    reviews: 189,
    category: 'Burger',
    image: '🍔',
    prepTime: '15-25 min',
    calories: 720,
  },
  {
    id: '3',
    name: 'Salmon Sushi Roll',
    description: 'Fresh salmon with avocado and cucumber, wrapped in nori',
    price: 15.99,
    rating: 4.9,
    reviews: 312,
    category: 'Sushi',
    image: '🍣',
    prepTime: '10-15 min',
    calories: 420,
  },
  {
    id: '4',
    name: 'Chocolate Cake',
    description: 'Rich and moist chocolate cake with chocolate frosting',
    price: 6.99,
    rating: 4.7,
    reviews: 156,
    category: 'Dessert',
    image: '🍰',
    prepTime: '5-10 min',
    calories: 520,
  },
  {
    id: '5',
    name: 'Iced Coffee',
    description: 'Refreshing cold brew coffee with milk and ice',
    price: 4.99,
    rating: 4.5,
    reviews: 287,
    category: 'Drinks',
    image: '☕',
    prepTime: '5 min',
    calories: 120,
  },
  {
    id: '6',
    name: 'Pepperoni Pizza',
    description: 'Loaded with pepperoni and extra cheese on a crispy crust',
    price: 14.99,
    rating: 4.8,
    reviews: 421,
    category: 'Pizza',
    image: '🍕',
    prepTime: '20-30 min',
    calories: 920,
  },
  {
    id: '7',
    name: 'Veggie Burger',
    description: 'Plant-based patty with fresh vegetables and special sauce',
    price: 11.99,
    rating: 4.4,
    reviews: 98,
    category: 'Burger',
    image: '🥗',
    prepTime: '15-25 min',
    calories: 580,
  },
  {
    id: '8',
    name: 'Tuna Sashimi',
    description: 'Premium quality tuna sliced to perfection',
    price: 18.99,
    rating: 4.9,
    reviews: 245,
    category: 'Sushi',
    image: '🍣',
    prepTime: '10-15 min',
    calories: 380,
  },
];

export const orders: Order[] = [
  {
    id: 'ORD001',
    date: '2024-10-20',
    items: [foodItems[0], foodItems[4]],
    total: 17.98,
    status: 'delivered',
  },
  {
    id: 'ORD002',
    date: '2024-10-19',
    items: [foodItems[1], foodItems[2]],
    total: 26.98,
    status: 'delivered',
  },
  {
    id: 'ORD003',
    date: '2024-10-18',
    items: [foodItems[3]],
    total: 6.99,
    status: 'processing',
  },
];
