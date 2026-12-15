import { Component, signal} from '@angular/core';
import { of, map, filter, interval, take } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-operators-exercise',
  styleUrl: './operators-exercise.css',
  templateUrl: './operators-exercise.html',
})
export class OperatorsExercise {

  // numbers = of(1, 2, 3, 4, 5);

  // result = '';

  // calculateSquares() {
  //   this.numbers.pipe(
  //     map(value => value * value)
  //   ).subscribe(value => {
  //     this.result += value + ' ';
  //   });
  // }


  // salariess= of(30000,40000,55000,65000,80000);
  // result='';
  // displaySalaries(){
  //   this.result='';

  //   this.salariess.pipe(
  //     filter(salary=>salary>50000)
  //   ).subscribe(salary=>{
  //     this.result+=salary + ' ';
  //   });
  // }


  // result = signal<number[]>([]);

  // generateNumbers() {
  //   this.result.set([]);

  //   interval(1000).pipe(
  //     take(10)
  //   ).subscribe(value => {
  //     this.result.update(numbers => [...numbers, value]);
  //   });
  // }


  // result = signal<number[]>([]);

  // generateMultiples() {
  //   this.result.set([]);

  //   interval(1000).pipe(
  //     take(10),
  //     map(value => (value + 1) * 5)
  //   ).subscribe(value => {
  //     this.result.update(numbers => [...numbers, value]);
  //   });
  // }


  result = signal<number[]>([]);

  generateSquares() {
    this.result.set([]);

    interval(1000).pipe(
      filter(value => value % 2 === 0),
      map(value => value * value),
      take(5)
    ).subscribe(value => {
      this.result.update(numbers => [...numbers, value]);
    });
  }
}