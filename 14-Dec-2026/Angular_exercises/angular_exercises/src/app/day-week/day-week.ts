import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-day-week',
  styleUrl: './day-week.css',
  templateUrl: './day-week.html',
})
export class DayWeek {
  day=1;
  changeDay(value:number){
    this.day=value;
  }
}
