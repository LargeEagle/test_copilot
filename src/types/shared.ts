// 平台無關的基礎類型
export interface BaseResponse<T> {
  data: T;
  status: number;
  message?: string;
}

// 用戶相關
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
}

// 商品相關
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  images: {
    id: string;
    url: string;
    alt?: string;
  }[];
  category: {
    id: string;
    name: string;
  };
  status: 'active' | 'inactive';
  inventory: number;
  attributes: Record<string, string | number>;
  createdAt: string;
  updatedAt: string;
}

// 購物車相關
export interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  addedAt: string;
}

export interface Cart {
  items: CartItem[];
  total: number;
  updatedAt: string;
}

// 訂單相關
export interface Order {
  id: string;
  userId: string;
  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: Address;
  paymentInfo: PaymentInfo;
  total: number;
  createdAt: string;
  updatedAt: string;
}

// 地址相關
export interface Address {
  id: string;
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  street: string;
  postcode: string;
  isDefault: boolean;
}

// 支付相關
export interface PaymentInfo {
  method: 'credit_card' | 'apple_pay' | 'google_pay' | 'other';
  status: 'pending' | 'completed' | 'failed';
  transactionId?: string;
  amount: number;
  currency: string;
  paidAt?: string;
}

// 通用接口
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}