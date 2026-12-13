import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-header',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header {
  searchText='';
  selectedCategory='All';
  constructor(private router: Router){}
  
  searchProducts() {
  this.router.navigate(['/products'], {
    queryParams: {
      search: this.searchText.trim(),
      category: this.selectedCategory
    },
    queryParamsHandling: 'merge'
  });
}
  goHome() {
  this.router.navigate(['/']);
}
}
