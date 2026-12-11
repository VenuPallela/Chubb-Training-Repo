
import { Component } from '@angular/core';

import { Employee } from './employee/employee';
import { EmployeeList } from './employee-list/employee-list';
import { ProductList } from './product-list/product-list';

@Component({
  selector: 'app-root',
  imports: [Employee, EmployeeList, ProductList],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {

  // name = 'Rahul Sharma';
  // salary = 85000;
  // department = 'IT';

  // updateSalary(newSalary: number) {
  //   this.salary = newSalary;
  // }

}
