
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Cart, CartItem } from '../../core/services/cart';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class CartComponent {

  cartItems$;

  constructor(private cartService: Cart) {
    this.cartItems$ = this.cartService.cartItems$;
  }

  // Increase quantity
  increaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(
      item.product.id,
      item.quantity + 1
    );
  }

  // Decrease quantity
  decreaseQuantity(item: CartItem): void {
    this.cartService.updateQuantity(
      item.product.id,
      item.quantity - 1
    );
  }

  // Remove product
  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  // Calculate subtotal
  getSubtotal(items: CartItem[]): number {
    return items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  }

  // Calculate total quantity
  getTotalItems(items: CartItem[]): number {
    return items.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }
}
