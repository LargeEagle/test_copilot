import axios from 'axios';
import { Product } from '../types';

const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const productService = {
  async getProducts() {
    const response = await api.get<Product[]>('/products');
    return response.data;
  },

  async getProduct(id: string) {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },
};

export const cartService = {
  getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
  },

  updateCart(items: { id: string; qty: number }[]) {
    localStorage.setItem('cart', JSON.stringify(items));
  },
};