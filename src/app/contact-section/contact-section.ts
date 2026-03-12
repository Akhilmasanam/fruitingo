import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ApiService } from '../api';
import { Product } from '../models/product';
import { Order } from '../models/order';

@Component({
  selector: 'app-contact-section',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './contact-section.html',
  styleUrl: './contact-section.css',
})
export class ContactSection implements OnInit {
  contactForm: FormGroup;
  products: Product[] = [];
  isSubmitting = false;
  submitMessage = '';

  constructor(private fb: FormBuilder, private api: ApiService) {
    this.contactForm = this.fb.group({
      name: ['', Validators.required],
      phone: ['', Validators.required],
      address: ['', Validators.required],
      product: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]]
    });
  }

  ngOnInit() {
    this.api.getProducts().subscribe(products => {
      this.products = products;
    });
  }

  onSubmit() {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      this.submitMessage = '';
      const order: Order = {
        id: 0,
        ...this.contactForm.value
      };
      this.api.createOrder(order).subscribe({
        next: () => {
          this.submitMessage = 'Order placed successfully! 🎉';
          this.contactForm.reset();
          this.contactForm.patchValue({ quantity: 1 });
          setTimeout(() => this.submitMessage = '', 5000);
        },
        error: () => {
          this.submitMessage = 'Failed to place order. Please try again.';
        },
        complete: () => {
          this.isSubmitting = false;
        }
      });
    } else {
      this.submitMessage = 'Please fill in all required fields.';
    }
  }
}
