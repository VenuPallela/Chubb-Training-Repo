
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import { Cart, CartItem } from '../../core/services/cart';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './payment.html',
  styleUrl: './payment.css'
})
export class Payment implements OnDestroy {

  cartItems: CartItem[] = [];

  paymentMethod = 'UPI';

  orderPlaced = false;
  orderNumber = '';

  orderItems: CartItem[] = [];
  orderTotal = 0;

  private cartSubscription: Subscription;

  constructor(
    private cartService: Cart,
    private router: Router
  ) {

    this.cartSubscription = this.cartService.cartItems$.subscribe(items => {

      this.cartItems = items;

      // Redirect only if no order has been placed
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

    // Store order details
    this.orderItems = this.cartItems.map(item => ({
      ...item
    }));

    this.orderTotal = this.getSubtotal();

    this.orderNumber = 'RZ' + Date.now();

    // Display success screen
    this.orderPlaced = true;

    // Clear cart after placing order
    this.cartService.clearCart();

    console.log('Order placed successfully!');
    console.log('Order Number:', this.orderNumber);
    console.log('Order Items:', this.orderItems);
    console.log('Order Total:', this.orderTotal);

  }

  ngOnDestroy(): void {
    this.cartSubscription.unsubscribe();
  }

}
