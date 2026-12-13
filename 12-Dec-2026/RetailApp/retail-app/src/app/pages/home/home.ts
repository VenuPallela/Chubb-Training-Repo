
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '../../models/product.model';
import { ProductCarousel } from '../../shared/components/product-carousel/product-carousel';
import { Cart } from '../../core/services/cart';
import { ProductService } from '../../core/services/product';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCarousel],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  products: Product[] = [];

  constructor(
    private cartService: Cart,
    private productService: ProductService
  ) {
    this.products = this.productService.getProducts();
  }

  // Today's Deals - 8 products
  get deals(): Product[] {
    return this.products.slice(0, 8);
  }

  // Explore Products - 4 products per main card
  get exploreProductGroups(): Product[][] {
    const groups: Product[][] = [];

    for (let i = 0; i < this.products.length; i += 4) {
      groups.push(this.products.slice(i, i + 4));
    }

    return groups;
  }

  // Add product to cart
  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    alert('Product added to cart successfully!');
  }

}
