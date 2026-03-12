import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product, CartItem } from './models/product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItems.asObservable();

  constructor() {
    this.loadCartFromStorage();
  }

  private loadCartFromStorage() {
    const stored = localStorage.getItem('cart');
    if (stored) {
      this.cartItems.next(JSON.parse(stored));
    }
  }

  private saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(this.cartItems.value));
  }

  addToCart(product: Product) {
    const current = this.cartItems.value;
    const existing = current.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      current.push({ product, quantity: 1 });
    }
    this.cartItems.next(current);
    this.saveCartToStorage();
  }

  removeFromCart(productId: number) {
    const current = this.cartItems.value.filter(item => item.product.id !== productId);
    this.cartItems.next(current);
    this.saveCartToStorage();
  }

  getCartItems(): CartItem[] {
    return this.cartItems.value;
  }

  getTotalPrice(): number {
    return this.cartItems.value.reduce((total, item) => total + item.product.price * item.quantity, 0);
  }

  updateQuantity(productId: number, quantity: number) {
    const current = this.cartItems.value;
    const item = current.find(i => i.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        this.removeFromCart(productId);
      } else {
        item.quantity = quantity;
        this.cartItems.next(current);
        this.saveCartToStorage();
      }
    }
  }

  clearCart() {
    this.cartItems.next([]);
    this.saveCartToStorage();
  }
}
