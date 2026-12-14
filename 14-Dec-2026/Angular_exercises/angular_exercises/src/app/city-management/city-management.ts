import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-city-management',
  styleUrl: './city-management.css',
  templateUrl: './city-management.html',
})
export class CityManagement {
  cities = ['Hyderabad', 'Mumbai', 'Delhi', 'Pune', 'Chennai'];

  deleteCity(index:number){
    this.cities.splice(index,1);
  }

  clearAll(){
    this.cities=[];
  }

  showCities= true;

  toggleCities(){
    this.showCities=!this.showCities;
  }
}
