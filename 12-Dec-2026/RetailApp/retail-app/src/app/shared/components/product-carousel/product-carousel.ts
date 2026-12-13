import {
  Component,
  Input,
  ViewChild,
  ElementRef
} from '@angular/core';
import { Cart } from '../../../core/services/cart';

import { CommonModule } from '@angular/common';
import { Product } from '../../../models/product.model';
@Component({
  selector: 'app-product-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-carousel.html',
  styleUrl: './product-carousel.css'
})
export class ProductCarousel {
  constructor(private cartService: Cart) {}

  @Input() products: Product[] = [];

  @ViewChild('carousel')
  carousel!: ElementRef<HTMLDivElement>;

  scroll(direction: number): void {

    this.carousel.nativeElement.scrollBy({
      left: direction * 600,
      behavior: 'smooth'
    });

  }
  addToCart(product: Product): void {
  this.cartService.addToCart(product);
  alert('Product added to cart successfully!');
}

}