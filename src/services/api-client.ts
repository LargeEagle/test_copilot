import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import { BaseResponse, PaginatedResponse } from '../types/shared';

export interface APIConfig {
  baseURL: string;
  timeout?: number;
  headers?: Record<string, string>;
}

export class APIClient {
  private client: AxiosInstance;

  constructor(config: APIConfig) {
    this.client = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout || 10000,
      headers: {
        'Content-Type': 'application/json',
        ...config.headers,
      },
    });

    // 請求攔截器
    this.client.interceptors.request.use(
      (config) => {
        // 從本地存儲獲取 token
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // 響應攔截器
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        // 統一錯誤處理
        if (error.response?.status === 401) {
          // 處理未授權
          this.handleUnauthorized();
        }
        return Promise.reject(error);
      }
    );
  }

  private getAuthToken(): string | null {
    // 根據平台實現不同的存儲訪問
    return localStorage.getItem('authToken');
  }

  private handleUnauthorized() {
    // 處理未授權情況
    localStorage.removeItem('authToken');
    // 跳轉到登錄頁
    window.location.href = '/login';
  }

  // 通用 GET 請求
  async get<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<BaseResponse<T>> {
    const response = await this.client.get<BaseResponse<T>>(url, config);
    return response.data;
  }

  // 通用分頁 GET 請求
  async getPaginated<T>(
    url: string,
    params?: Record<string, any>,
    config?: AxiosRequestConfig
  ): Promise<PaginatedResponse<T>> {
    const response = await this.client.get<PaginatedResponse<T>>(url, {
      ...config,
      params,
    });
    return response.data;
  }

  // 通用 POST 請求
  async post<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<BaseResponse<T>> {
    const response = await this.client.post<BaseResponse<T>>(url, data, config);
    return response.data;
  }

  // 通用 PUT 請求
  async put<T>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<BaseResponse<T>> {
    const response = await this.client.put<BaseResponse<T>>(url, data, config);
    return response.data;
  }

  // 通用 DELETE 請求
  async delete<T>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<BaseResponse<T>> {
    const response = await this.client.delete<BaseResponse<T>>(url, config);
    return response.data;
  }
}

// 創建 API 客戶端實例
const isPlatformWeb = typeof window !== 'undefined';
const apiConfig: APIConfig = {
  baseURL: isPlatformWeb ? '/api' : 'https://api.example.com',
  headers: {
    'Platform': isPlatformWeb ? 'web' : 'mobile',
  },
};

export const api = new APIClient(apiConfig);