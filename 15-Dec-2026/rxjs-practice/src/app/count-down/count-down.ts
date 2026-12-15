import { Component, signal, OnDestroy } from '@angular/core';
import { interval, Subscription } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-count-down',
  styleUrl: './count-down.css',
  templateUrl: './count-down.html',
})
export class CountDown implements OnDestroy {

  get formattedTime() {
  const minutes = Math.floor(this.counter() / 60);
  const seconds = this.counter() % 60;

  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

  counter = signal(10);

  subscription?: Subscription;

    startTimer() {

    this.subscription?.unsubscribe();

    this.subscription = interval(1000).subscribe(() => {

      if (this.counter() > 0) {

        this.counter.update(value => value - 1);

        console.log('Counter:', this.counter());

      } else {

        this.stopTimer();

      }

    });

  }


  stopTimer() {

    this.subscription?.unsubscribe();

    console.log('Subscription stopped');

  }

  resetTimer() {

    this.stopTimer();

    this.counter.set(10);

  }

  // Home (100 images)      Todays Deals   About Us   Contact Us

  ngOnDestroy() { // Lifecycle hook called when the component is destroyed

    // unload all the 100 images and free up memory
    console.log('Component is being destroyed');

    this.stopTimer();

  }

}