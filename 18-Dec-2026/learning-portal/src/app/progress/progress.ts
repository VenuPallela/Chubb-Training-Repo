import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink,RouterOutlet],
  selector: 'app-progress',
  styleUrl: './progress.css',
  templateUrl: './progress.html',
})
export class Progress {}
