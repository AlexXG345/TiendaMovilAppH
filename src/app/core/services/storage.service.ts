import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class StorageService {
  private _storage: Storage | null = null;
  private readonly TOKEN_KEY = 'auth_token';
  private readonly USER_KEY = 'user_data';
  private readonly CART_KEY = 'shopping_cart';

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    const storage = await this.storage.create();
    this._storage = storage;
  }

  async setToken(token: string): Promise<void> {
    await Preferences.set({ key: this.TOKEN_KEY, value: token });
    if (this._storage) {
      await this._storage.set(this.TOKEN_KEY, token);
    }
  }

  async getToken(): Promise<string | null> {
    const { value } = await Preferences.get({ key: this.TOKEN_KEY });
    return value;
  }

  async removeToken(): Promise<void> {
    await Preferences.remove({ key: this.TOKEN_KEY });
    if (this._storage) {
      await this._storage.remove(this.TOKEN_KEY);
    }
  }

  async setUser(user: any): Promise<void> {
    await Preferences.set({ 
      key: this.USER_KEY, 
      value: JSON.stringify(user) 
    });
    if (this._storage) {
      await this._storage.set(this.USER_KEY, user);
    }
  }

  async getUser(): Promise<any> {
    const { value } = await Preferences.get({ key: this.USER_KEY });
    return value ? JSON.parse(value) : null;
  }

  async removeUser(): Promise<void> {
    await Preferences.remove({ key: this.USER_KEY });
    if (this._storage) {
      await this._storage.remove(this.USER_KEY);
    }
  }

  async setCart(cart: any): Promise<void> {
    await Preferences.set({ 
      key: this.CART_KEY, 
      value: JSON.stringify(cart) 
    });
    if (this._storage) {
      await this._storage.set(this.CART_KEY, cart);
    }
  }

  async getCart(): Promise<any> {
    const { value } = await Preferences.get({ key: this.CART_KEY });
    return value ? JSON.parse(value) : { items: [], total: 0, itemCount: 0 };
  }

  async clear(): Promise<void> {
    await Preferences.clear();
    if (this._storage) {
      await this._storage.clear();
    }
  }
}