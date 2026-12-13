
import { Component } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductCarousel } from '../../shared/components/product-carousel/product-carousel';
import { Cart } from '../../core/services/cart';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ProductCarousel],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  constructor(private cartService: Cart) {}

  products: Product[] = [
    {
      id: 1,
      name: 'Samsung Galaxy S24 Ultra 5G',
      brand: 'Samsung',
      category: 'Mobiles',
      price: 89999,
      originalPrice: 129999,
      discount: 31,
      rating: 4.5,
      reviews: 2450,
      image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400',
      description: 'Premium Samsung smartphone',
      delivery: 'FREE delivery tomorrow',
      badge: 'Best Seller',
      inStock: true
    },
    {
      id: 2,
      name: 'Apple iPhone 16',
      brand: 'Apple',
      category: 'Mobiles',
      price: 69999,
      originalPrice: 79999,
      discount: 13,
      rating: 4.7,
      reviews: 1850,
      image: 'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=400',
      description: 'Apple smartphone',
      delivery: 'FREE delivery in 2 days',
      badge: 'Limited Deal',
      inStock: true
    },
    {
      id: 3,
      name: 'Sony Wireless Headphones',
      brand: 'Sony',
      category: 'Electronics',
      price: 4999,
      originalPrice: 7999,
      discount: 38,
      rating: 4.3,
      reviews: 1200,
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      description: 'Wireless headphones',
      delivery: 'FREE delivery in 2 days',
      badge: 'Popular',
      inStock: true
    },
    {
      id: 4,
      name: 'Smart Watch',
      brand: 'Noise',
      category: 'Electronics',
      price: 2499,
      originalPrice: 4999,
      discount: 50,
      rating: 4.2,
      reviews: 900,
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      description: 'Smart fitness watch',
      delivery: 'FREE delivery tomorrow',
      badge: 'Hot Deal',
      inStock: true
    },
    {
      id: 5,
      name: 'HP Laptop',
      brand: 'HP',
      category: 'Computers',
      price: 55999,
      originalPrice: 65999,
      discount: 15,
      rating: 4.4,
      reviews: 1500,
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
      description: 'HP performance laptop',
      delivery: 'FREE delivery in 2 days',
      badge: 'Best Seller',
      inStock: true
    },
    {
      id: 6,
      name: 'Canon Camera',
      brand: 'Canon',
      category: 'Electronics',
      price: 45999,
      originalPrice: 52999,
      discount: 13,
      rating: 4.6,
      reviews: 750,
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400',
      description: 'Digital camera',
      delivery: 'FREE delivery tomorrow',
      badge: 'Popular',
      inStock: true
    }
  ];

  get deals(): Product[] {
    return this.products.slice(0, 6);
  }

  // Add product to cart
  addToCart(product: Product): void {
  console.log('Button clicked:', product);

  this.cartService.addToCart(product);

  console.log('Cart service called');

  alert('Product added to cart successfully!');
}

}
