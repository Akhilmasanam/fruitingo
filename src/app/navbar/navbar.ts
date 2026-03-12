import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  cartCount = 0;
  isMenuOpen = false;
  isOwner = false;
  username: string | null = null;

  constructor(private cartService: CartService, private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.cartService.cartItems$.subscribe(items => {
      this.cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
    });

    this.isOwner = this.auth.isOwner();
    this.username = this.auth.getRole() ? localStorage.getItem('username') : null;
    this.auth.currentUser().subscribe(u => {
      this.isOwner = !!(u && u.role === 'owner');
      this.username = u?.username || null;
    });
  }

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/']);
  }
}
