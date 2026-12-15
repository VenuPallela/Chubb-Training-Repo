import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CountDown } from './count-down/count-down';
import { OperatorsExercise } from './operators-exercise/operators-exercise';
import { RxjsDemo } from './rxjs-demo/rxjs-demo';
import { ShoppingCart } from './shopping-cart/shopping-cart';
import { NotificationSystem } from './notification-system/notification-system';

@Component({
  imports: [RouterOutlet, CountDown, OperatorsExercise, RxjsDemo, ShoppingCart, NotificationSystem],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('rxjs-practice');
}
