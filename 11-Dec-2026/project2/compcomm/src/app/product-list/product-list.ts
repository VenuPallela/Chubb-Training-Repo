

import { Component } from '@angular/core';

interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
}

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})

export class ProductList {

  // Product details
  products: Product[] = [
    { id: 101, name: 'Laptop', price: 55000, stock: 10 },
    { id: 102, name: 'Mobile', price: 25000, stock: 3 },
    { id: 103, name: 'Keyboard', price: 1500, stock: 0 },
    { id: 104, name: 'Monitor', price: 12000, stock: 15 },
    { id: 105, name: 'Mouse', price: 800, stock: 2 }
  ];

  // Show or hide products
  showProducts: boolean = true;

  toggleProducts() {
    this.showProducts = !this.showProducts;
  }

  // Delete individual product
  deleteProduct(id: number) {
    this.products = this.products.filter(
      product => product.id !== id
    );
  }

  // Clear all products
  clearAllProducts() {
    this.products = [];
  }

}

