import { Component } from '@angular/core';

@Component({
  selector: 'app-calculator',
  imports: [],
  templateUrl: './calculator.html',
  styleUrl: './calculator.css',
})
export class Calculator {

  num1: number = 20;
  num2: number = 10;
  result: number | string = 0;

  add() {
    this.result = this.num1 + this.num2;
  }

  subtract() {
    this.result = this.num1 - this.num2;
  }

  multiply() {
    this.result = this.num1 * this.num2;
  }

  divide() {
    if (this.num2 === 0) {
      this.result = 'Cannot divide by zero';
    } else {
      this.result = this.num1 / this.num2;
    }
  }
}