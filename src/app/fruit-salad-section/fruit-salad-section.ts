import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api';
import { CartService } from '../cart';
import { Product } from '../models/product';

@Component({
  selector: 'app-fruit-salad-section',
  imports: [CommonModule],
  templateUrl: './fruit-salad-section.html',
  styleUrl: './fruit-salad-section.css',
})
export class FruitSaladSection implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  searchTerm = '';
  maxPrice = 0;

  constructor(private api: ApiService, private cart: CartService) {}

  ngOnInit() {
    this.api.getProducts().subscribe(products => {
      this.products = products.filter(p => p.category === 'Salads');
      this.filteredProducts = [...this.products];
    });
  }

  addToCart(product: Product) {
    this.cart.addToCart(product);
  }

  onSearch(event: any) {
    this.searchTerm = event.target.value;
    this.filterProducts();
  }

  onPriceChange(event: any) {
    this.maxPrice = +event.target.value || 0;
    this.filterProducts();
  }

  filterProducts() {
    this.filteredProducts = this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase()) &&
      (!this.maxPrice || p.price <= this.maxPrice)
    );
  }
}
