import { Service } from '@angular/core';

@Service()
export class CalculatorService {

  num1 = 20;
  num2 = 10;

  add() {
    return this.num1 + this.num2;
  }

  sub() {
    return this.num1 - this.num2;
  }

  mul() {
    return this.num1 * this.num2;
  }

  div() {
    return this.num1 / this.num2;
  }
}