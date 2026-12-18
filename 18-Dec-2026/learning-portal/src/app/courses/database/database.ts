import { Component } from '@angular/core';
import { CourseService } from '../course';
@Component({
  imports: [],
  selector: 'app-database',
  styleUrl: './database.css',
  templateUrl: './database.html',
})
export class Database {
  courses: any[] = [];
  
    constructor(private courseService:CourseService){
      this.courses=this.courseService.getCoursesByCategory('Database');
    }
}
