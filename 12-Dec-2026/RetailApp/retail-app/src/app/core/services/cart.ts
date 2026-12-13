
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class Cart {

  private storageKey = 'retailzone_cart';

  private cartItemsSubject = new BehaviorSubject<CartItem[]>(
    this.loadCart()
  );

  cartItems$ = this.cartItemsSubject.asObservable();

  // Load cart from localStorage
  private loadCart(): CartItem[] {

    const savedCart = localStorage.getItem(this.storageKey);

    return savedCart ? JSON.parse(savedCart) : [];

  }

  // Update cart and save to localStorage
  private updateCart(items: CartItem[]): void {

    this.cartItemsSubject.next(items);

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(items)
    );

  }

  // Add product to cart
  addToCart(product: Product): void {

    if (!product.inStock) {
      return;
    }

    const items = [...this.cartItemsSubject.value];

    const existingItem = items.find(
      item => item.product.id === product.id
    );

    if (existingItem) {

      existingItem.quantity++;

    } else {

      items.push({
        product: product,
        quantity: 1
      });

    }

    this.updateCart(items);

  }

  // Increase or decrease quantity
  updateQuantity(productId: number, quantity: number): void {

    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const items = [...this.cartItemsSubject.value];

    const existingItem = items.find(
      item => item.product.id === productId
    );

    if (existingItem) {

      existingItem.quantity = quantity;

      this.updateCart(items);

    }

  }

  // Remove product
  removeFromCart(productId: number): void {

    const items = this.cartItemsSubject.value.filter(
      item => item.product.id !== productId
    );

    this.updateCart(items);

  }

  // Get subtotal
  getSubtotal(): number {

    return this.cartItemsSubject.value.reduce(
      (total, item) =>
        total + item.product.price * item.quantity,
      0
    );

  }

  // Get total items
  getTotalItems(): number {

    return this.cartItemsSubject.value.reduce(
      (total, item) => total + item.quantity,
      0
    );

  }

  // Clear cart
  clearCart(): void {

    this.updateCart([]);

  }

}
