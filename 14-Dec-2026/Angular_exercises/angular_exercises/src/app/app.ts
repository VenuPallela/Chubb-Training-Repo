import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentGrades } from './student-grades/student-grades';
import { ProductStock } from './product-stock/product-stock';
import { DayWeek } from './day-week/day-week';
import { CityManagement } from './city-management/city-management';


@Component({
  imports: [RouterOutlet, StudentGrades, ProductStock, DayWeek, CityManagement],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular_exercises');
}
