import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { StorageService } from './storage.service';
import { Cart, CartItem } from '../../models/cart-item';
import { Product } from '../../models/product';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartSubject = new BehaviorSubject<Cart>({ items: [], total: 0, itemCount: 0 });
  public cart$ = this.cartSubject.asObservable();

  constructor(private storage: StorageService) {
    this.loadCart();
  }

  private async loadCart() {
    const cart = await this.storage.getCart();
    this.cartSubject.next(cart);
  }

  get cartValue(): Cart {
    return this.cartSubject.value;
  }

  addItem(product: Product, quantity: number = 1): void {
    const currentCart = this.cartSubject.value;
    const existingItem = currentCart.items.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
      existingItem.subtotal = existingItem.product.price * existingItem.quantity;
    } else {
      currentCart.items.push({
        product,
        quantity,
        subtotal: product.price * quantity
      });
    }

    this.updateCart(currentCart);
  }

  removeItem(productId: number): void {
    const currentCart = this.cartSubject.value;
    currentCart.items = currentCart.items.filter(item => item.product.id !== productId);
    this.updateCart(currentCart);
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeItem(productId);
      return;
    }

    const currentCart = this.cartSubject.value;
    const item = currentCart.items.find(item => item.product.id === productId);
    
    if (item) {
      item.quantity = quantity;
      item.subtotal = item.product.price * quantity;
      this.updateCart(currentCart);
    }
  }

  incrementQuantity(productId: number): void {
    const currentCart = this.cartSubject.value;
    const item = currentCart.items.find(item => item.product.id === productId);
    
    if (item) {
      this.updateQuantity(productId, item.quantity + 1);
    }
  }

  decrementQuantity(productId: number): void {
    const currentCart = this.cartSubject.value;
    const item = currentCart.items.find(item => item.product.id === productId);
    
    if (item) {
      this.updateQuantity(productId, item.quantity - 1);
    }
  }

  clearCart(): void {
    const emptyCart: Cart = { items: [], total: 0, itemCount: 0 };
    this.updateCart(emptyCart);
  }

  private updateCart(cart: Cart): void {
    cart.itemCount = cart.items.reduce((count, item) => count + item.quantity, 0);
    cart.total = cart.items.reduce((sum, item) => sum + item.subtotal, 0);
    
    this.cartSubject.next(cart);
    this.storage.setCart(cart);
  }

  getItemCount(): number {
    return this.cartSubject.value.itemCount;
  }

  getTotal(): number {
    return this.cartSubject.value.total;
  }

  isEmpty(): boolean {
    return this.cartSubject.value.items.length === 0;
  }
}