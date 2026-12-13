
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css'
})
export class About {

  features = [
    {
      icon: '🚚',
      title: 'Fast & Reliable Delivery',
      description: 'Get your favorite products delivered to your doorstep with reliable delivery services.'
    },
    {
      icon: '💰',
      title: 'Great Value',
      description: 'Discover quality products at competitive prices and enjoy great deals every day.'
    },
    {
      icon: '🔒',
      title: 'Secure Shopping',
      description: 'Shop confidently with a focus on secure transactions and customer privacy.'
    },
    {
      icon: '🎧',
      title: 'Customer Support',
      description: 'Our customer-first approach ensures a smooth and helpful shopping experience.'
    }
  ];

  stats = [
    { number: '15+', label: 'Products Available' },
    { number: '100%', label: 'Customer Focused' },
    { number: '24/7', label: 'Shopping Access' },
    { number: '1', label: 'Simple Shopping Destination' }
  ];

}
