
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails {

  productId: string | null = null;

  productName: string | null = null;

  constructor(private route: ActivatedRoute) {

    this.productId = this.route.snapshot.paramMap.get('id');

    this.productName = this.route.snapshot.paramMap.get('name');

  }

}
