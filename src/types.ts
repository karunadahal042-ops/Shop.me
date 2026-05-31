export interface Product {
  id: string;
  name: string;
  nepaliName: string;
  category: 'groceries' | 'kitchenware' | 'clothing' | 'festivals_puja' | 'herbs_ayurveda' | 'tech_utilities';
  price: number; // in Nepalese Rupees (NPR)
  rating: number;
  image: string;
  origin: string; // e.g., Mustang, Kalimati, Janakpur, Terai, Lalitpur
  description: string;
  nepaliDescription: string;
  isSpecialDeals?: boolean;
  stock: number;
  unit: string; // e.g., "kg", "pack", "liter", "piece", "pair"
  tags: string[];
}

export interface Review {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  nepaliComment: string;
  date: string;
  avatarSeed: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Region {
  id: string;
  name: string;
  districts: string[];
  shippingFee: number;
  deliveryEstimate: string;
  description: string;
}

export interface FestivalEvent {
  id: string;
  name: string;
  nepaliName: string;
  description: string;
  nepaliDescription: string;
  bannerImage: string;
  items: {
    productId: string;
    quantity: number;
  }[];
}

export interface Order {
  id: string;
  date: string;
  items: {
    productId: string;
    productName: string;
    productNepaliName: string;
    quantity: number;
    price: number;
    image: string;
  }[];
  totalPrice: number;
  shippingFee: number;
  discount: number;
  region: string;
  district: string;
  addressDetails: string;
  paymentMethod: 'esewa' | 'khalti' | 'cod';
  phoneNumber: string;
  status: 'ordered' | 'packing' | 'shipping' | 'delivered';
  estimatedDeliveryDate: string;
}
