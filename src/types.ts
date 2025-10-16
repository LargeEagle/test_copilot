export interface BaseResponse<T> {
  data: T;
  status: number;
  message?: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  images?: string[];
  category: {
    id: string;
    name: string;
  };
  status: 'active' | 'inactive';
  inventory: number;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  id: number;
  qty: number;
}

export interface CartItemWithDetails extends Product {
  qty: number;
}