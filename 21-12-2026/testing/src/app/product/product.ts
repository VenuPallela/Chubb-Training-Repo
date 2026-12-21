import { Component, inject } from '@angular/core';
import { Discount } from '../discount';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product {
  price=2000;
  discountService=inject(Discount);

  discountPercentage=0;

  finalPrice=0;


  calculateFinalPrice(){
    this.discountPercentage=this.discountService.getDiscountPercentage();

    this.finalPrice=this.price-(this.price*this.discountPercentage/100);
  }
}
