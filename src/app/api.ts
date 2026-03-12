import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Product } from './models/product';
import { Order } from './models/order';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = 'http://localhost:8080/api'; // Update in environment.ts

  constructor(private http: HttpClient) {}


  getProducts(): Observable<Product[]> {
    // return this.http.get<Product[]>('assets/products.json');
    return this.http.get<Product[]>('http://127.0.0.1:8000/fruits');
  }

  addProduct(product: Partial<Product>): Observable<Product> {
    return this.http.post<Product>('http://127.0.0.1:8000/fruits', product);
  }

  updateProduct(id: number, product: Partial<Product>): Observable<Product> {
    return this.http.put<Product>(`http://127.0.0.1:8000/fruits/${id}`, product);
  }

  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`http://127.0.0.1:8000/fruits/${id}`);
  }

  createOrder(order: Order): Observable<Order> {
    // Mock
    order.id = Date.now(); // Mock id
    return of(order);
    // For backend: return this.http.post<Order>(`${this.baseUrl}/orders`, order);
  }

  getOrders(): Observable<Order[]> {
    // Mock
    return of([]);
    // For backend: return this.http.get<Order[]>(`${this.baseUrl}/orders`);
  }
}
