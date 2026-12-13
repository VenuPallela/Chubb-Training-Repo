
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

import { Cart, CartItem } from '../../core/services/cart';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class Payment {

  cartItems: CartItem[] = [];

  paymentMethod = 'UPI';

  orderPlaced = false;
  orderNumber = '';

  orderItems: CartItem[] = [];
  orderTotal = 0;

  constructor(
    private cartService: Cart,
    private router: Router
  ) {
    this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;

      if (items.length === 0 && !this.orderPlaced) {
        this.router.navigate(['/cart']);
      }
    });
  }

  getSubtotal(): number {
    return this.cartItems.reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    );
  }

  placeOrder(): void {

    if (this.cartItems.length === 0) {
      return;
    }

    // Save order details before clearing the cart
    this.orderItems = this.cartItems.map(item => ({
      ...item
    }));

    this.orderTotal = this.getSubtotal();

    this.orderNumber = 'RZ' + Date.now();

    // Show success message
    this.orderPlaced = true;

    // Clear the cart
    this.cartService.clearCart();

  }

}
