
import { Component, OnDestroy } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';

@Component({
  selector: 'app-shopping-cart',
  standalone: true,
  imports: [],
  templateUrl: './shopping-cart.html',
  styleUrl: './shopping-cart.css'
})
export class ShoppingCart implements OnDestroy {

  // BehaviorSubject with initial cart count 0
  cartCount = new BehaviorSubject<number>(0);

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
  addProduct() {
    this.cartCount.next(this.cartCount.value + 1);
  }

  // Remove a product
  removeProduct() {
    if (this.cartCount.value > 0) {
      this.cartCount.next(this.cartCount.value - 1);
    }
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
      this.subscriber1 = this.cartCount.subscribe(value => {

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
      this.subscriber2 = this.cartCount.subscribe(value => {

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

    this.cartCount.next(0);
    this.messages = [];
  }

  // Unsubscribe when component is destroyed
  ngOnDestroy() {
    this.subscriber1?.unsubscribe();
    this.subscriber2?.unsubscribe();
  }
}
