import { Component, OnDestroy} from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';


@Component({
  imports: [],
  selector: 'app-live-cricket-score',
  styleUrl: './live-cricket-score.css',
  templateUrl: './live-cricket-score.html',
})


export class LiveCricketScore implements OnDestroy {

  // BehaviorSubject with initial cart count 0
  runsCount = new BehaviorSubject<number>(0);

  currentCount = 0;

  // Subscriber details
  subscriber1Status = false;
  subscriber2Status = false;

  subscriber1Value: number | null = null;
  subscriber2Value: number | null = null;

  // Store subscriptions
  subscriber1: Subscription | null = null;
  subscriber2: Subscription | null = null;

  // Console output messages
  messages: string[] = [];

  // Add a product
  addOne() {
    this.runsCount.next(this.runsCount.value + 1);
  }


  addFour() {
    this.runsCount.next(this.runsCount.value + 4);
  }

  addSix() {
    this.runsCount.next(this.runsCount.value + 6);
  }




  // Subscribe Subscriber 1
  subscribe1() {

    if (this.subscriber1Status) {
      this.subscriber1?.unsubscribe();
      this.subscriber1 = null;

      this.subscriber1Status = false;
      this.subscriber1Value = null;

      this.addMessage('Subscriber 1 unsubscribed');
    }
    else {
      this.subscriber1 = this.runsCount.subscribe(value => {

        this.currentCount = value;
        this.subscriber1Value = value;

        this.addMessage('Subscriber 1 received: ' + value);
      });

      this.subscriber1Status = true;
    }
  }

  // Subscribe Subscriber 2
  subscribe2() {

    if (this.subscriber2Status) {
      this.subscriber2?.unsubscribe();
      this.subscriber2 = null;

      this.subscriber2Status = false;
      this.subscriber2Value = null;

      this.addMessage('Subscriber 2 unsubscribed');
    }
    else {
      this.subscriber2 = this.runsCount.subscribe(value => {

        this.currentCount = value;
        this.subscriber2Value = value;

        this.addMessage('Subscriber 2 received: ' + value);
      });

      this.subscriber2Status = true;
    }
  }

  // Add messages to console output
  addMessage(message: string) {
    this.messages = [...this.messages, message];
  }

  // Reset the demo
  resetDemo() {

    this.runsCount.next(0);
    this.messages = [];
  }

  // Unsubscribe when component is destroyed
  ngOnDestroy() {
    this.subscriber1?.unsubscribe();
    this.subscriber2?.unsubscribe();
  }
}
