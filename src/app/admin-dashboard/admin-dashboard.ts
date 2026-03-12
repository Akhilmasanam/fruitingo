import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api';
import { Product } from '../models/product';
import { Order } from '../models/order';

@Component({
  selector: 'app-admin-dashboard',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit {
  products: Product[] = [];
  orders: Order[] = [];
  addProductForm: FormGroup;
  editingProduct: Product | null = null;
  editForm: FormGroup;

  constructor(private api: ApiService, private fb: FormBuilder) {
    this.addProductForm = this.fb.group({
      name: ['', Validators.required],
      price: [0, Validators.required],
      image: [''],
      category: ['', Validators.required],
      description: ['']
    });

    this.editForm = this.fb.group({
      name: ['', Validators.required],
      price: [0, Validators.required],
      image: [''],
      category: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    this.loadProducts();
    this.loadOrders();
  }

  loadProducts() {
    this.api.getProducts().subscribe(products => {
      this.products = products;
    });
  }

  loadOrders() {
    this.api.getOrders().subscribe(orders => {
      this.orders = orders;
    });
  }

  addProduct() {
    if (this.addProductForm.valid) {
      const newProduct = this.addProductForm.value;
      this.api.addProduct(newProduct).subscribe((created) => {
        this.products.push(created);
        this.addProductForm.reset();
      });
    }
  }

  editProduct(product: Product) {
    console.log(product)
    this.editingProduct = product;
    this.editForm.patchValue(product);
  }

  updateProduct() {
    if (this.editForm.valid && this.editingProduct) {
      const updated = { ...this.editingProduct, ...this.editForm.value };
      this.api.updateProduct(this.editingProduct.id, updated).subscribe(
        (result) => {
          const index = this.products.findIndex(p => p.id === this.editingProduct!.id);
          if (index !== -1) {
            this.products[index] = result;
          }
          this.editingProduct = null;
          this.editForm.reset();
        }
      );
    }
  }

  cancelEdit() {
    this.editingProduct = null;
    this.editForm.reset();
  }

  deleteProduct(id: number) {
    this.api.deleteProduct(id).subscribe(() => {
      this.products = this.products.filter(p => p.id !== id);
    });
  }

  get totalRevenue(): number {
    return this.orders.reduce((sum, order) => {
      const product = this.products.find(p => p.name === order.product);
      return sum + (product ? product.price * order.quantity : 0);
    }, 0);
  }
}
