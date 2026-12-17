import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { Policies } from './policies/policies';
import { PolicyDetails } from './policy-details/policy-details';
import { About } from './about/about';
import { PageNotFound } from './page-not-found/page-not-found';

@Component({
  imports: [RouterOutlet, RouterLink, Home, Policies, PolicyDetails, About, PageNotFound],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('insurance-policies');
}
