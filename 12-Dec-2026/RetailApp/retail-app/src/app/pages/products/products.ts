import { Component, ChangeDetectorRef } from '@angular/core';
import { Product } from '../../models/product.model';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {

  searchText = '';
  selectedCategory = 'All';

  products: Product[] = [];

  filteredProducts: Product[] = [];

  constructor(
  private route: ActivatedRoute,
  private productService: ProductService,
  private cdr: ChangeDetectorRef
) {
  this.products = this.productService.getProducts();

  this.route.queryParamMap.subscribe(params => {

    this.searchText = params.get('search') || '';
    this.selectedCategory = params.get('category') || 'All';

    this.filterProducts();

    // Update the view immediately
    this.cdr.detectChanges();

  });
}

  
filterProducts(): void {

  const search = this.searchText.toLowerCase().trim();

  this.filteredProducts = this.products.filter(product => {

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.brand.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search);

    const matchesCategory =
      this.selectedCategory === 'All' ||
      product.category.toLowerCase() ===
      this.selectedCategory.toLowerCase();

    return matchesSearch && matchesCategory;

  });

  // Debug output (after filtering)
  console.log('Filtered count:', this.filteredProducts.length);
  console.log(
    'Filtered names:',
    this.filteredProducts.map(p => p.name)
  );

}


}