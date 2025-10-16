export interface Storage {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
  clear: () => Promise<void>;
}

// Web 存儲實現
class WebStorage implements Storage {
  async getItem(key: string): Promise<string | null> {
    return localStorage.getItem(key);
  }

  async setItem(key: string, value: string): Promise<void> {
    localStorage.setItem(key, value);
  }

  async removeItem(key: string): Promise<void> {
    localStorage.removeItem(key);
  }

  async clear(): Promise<void> {
    localStorage.clear();
  }
}

// 創建存儲實例
const storage = new WebStorage();

// 封裝常用的存儲操作
export const storageService = {
  // 用戶 Token
  async getAuthToken(): Promise<string | null> {
    return storage.getItem('authToken');
  },

  async setAuthToken(token: string): Promise<void> {
    await storage.setItem('authToken', token);
  },

  async removeAuthToken(): Promise<void> {
    await storage.removeItem('authToken');
  },

  // 用戶資料
  async getUser<T>(): Promise<T | null> {
    const data = await storage.getItem('user');
    return data ? JSON.parse(data) : null;
  },

  async setUser<T>(user: T): Promise<void> {
    await storage.setItem('user', JSON.stringify(user));
  },

  async removeUser(): Promise<void> {
    await storage.removeItem('user');
  },

  // 購物車數據
  async getCart<T>(): Promise<T | null> {
    const data = await storage.getItem('cart');
    return data ? JSON.parse(data) : null;
  },

  async setCart<T>(cart: T): Promise<void> {
    await storage.setItem('cart', JSON.stringify(cart));
  },

  async removeCart(): Promise<void> {
    await storage.removeItem('cart');
  },

  // 主題設置
  async getTheme(): Promise<'light' | 'dark' | null> {
    return storage.getItem('theme') as Promise<'light' | 'dark' | null>;
  },

  async setTheme(theme: 'light' | 'dark'): Promise<void> {
    await storage.setItem('theme', theme);
  },

  // 清除所有數據
  async clearAll(): Promise<void> {
    await storage.clear();
  },
};