// lifecycle events

// import { Component, signal } from '@angular/core';
// import { Employee } from './employee/employee';

// @Component({
//   selector: 'app-root',
//   imports: [Employee],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

//   showEmployee = signal(false);

//   salary = signal(50000);

//   showComponent() {
//     this.showEmployee.set(true);
//   }

//   hideComponent() {
//     this.showEmployee.set(false);
//   }

//   increaseSalary() {
//     this.salary.update(value => value + 5000);
//   }

// }


//custom directives
// import { Component } from '@angular/core';
// import { Highlight } from './highlight';
// import { FontSize } from './font-size';

// @Component({
//   selector: 'app-root',
//   imports: [Highlight, FontSize],
//   templateUrl: './app.html',
//   styleUrl: './app.css'
// })
// export class App {

// }


//Pipes
import { Component } from '@angular/core';

import {
  UpperCasePipe,
  LowerCasePipe,
  TitleCasePipe,
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  PercentPipe,
  JsonPipe,
  SlicePipe
} from '@angular/common';
import { MaskPipe } from './mask-pipe-pipe';
import { GradePipe } from './grade-pipe';
import { FileSizePipe } from './file-size-pipe';
import { DiscountPipe } from './discount-pipe';
import { Card } from './card/card';

@Component({
  selector: 'app-root',
  imports: [
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    CurrencyPipe,
    DatePipe,
    DecimalPipe,
    PercentPipe,
    JsonPipe,
    SlicePipe,
    MaskPipe,
    GradePipe,
    FileSizePipe,
    DiscountPipe,
    Card
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {


  //pipes
  // name = 'rahul sharma';

  // salary = 50000;

  // joiningDate = new Date(2026, 11, 17);

  // performance = 0.85;

  // rating = 4.56789;

  // employee = {
  //   id: 101,
  //   name: 'Rahul Sharma',
  //   department: 'IT'
  // };

  //masked pipes
  // policyNumber='123456123456';

  // accountNumber='898989767676';

  // mobileNumber='7893343198';



  //Custom Pipe Exercises

  

}