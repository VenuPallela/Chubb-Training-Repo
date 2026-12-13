
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { Product } from '../models/product.model';
import { ProductService } from '../core/services/product';
import { Cart } from '../core/services/cart';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {

  product!: Product;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: Cart
  ) {}

  ngOnInit(): void {

    const id = Number(this.route.snapshot.paramMap.get('id'));

    const product = this.productService.getProductById(id);

    if (product) {
      this.product = product;
    }

  }

  // Add product to cart
  addToCart(): void {

    if (!this.product) {
      return;
    }

    this.cartService.addToCart(this.product);

    alert('Product added to cart successfully!');

  }

}
