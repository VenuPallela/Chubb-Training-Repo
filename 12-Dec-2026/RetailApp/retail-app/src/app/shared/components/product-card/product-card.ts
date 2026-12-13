import { Component, Input } from '@angular/core';
import { Product } from '../../../models/product.model';
@Component({
  imports: [],
  selector: 'app-product-card',
  styleUrl: './product-card.css',
  templateUrl: './product-card.html',
})
export class ProductCard {
  @Input() product!: Product;
}
