import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart';
import { CartItem } from '../models/product';

@Component({
  selector: 'app-cart-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage implements OnInit {
  cartItems: CartItem[] = [];
  totalPrice = 0;

  constructor(private cart: CartService) {}

  ngOnInit() {
    this.cart.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.totalPrice = this.cart.getTotalPrice();
    });
  }

  removeFromCart(productId: number) {
    this.cart.removeFromCart(productId);
  }

  clearCart() {
    this.cart.clearCart();
  }

  updateQuantity(item: CartItem, newQuantity: number) {
    this.cart.updateQuantity(item.product.id, newQuantity);
  }
}
