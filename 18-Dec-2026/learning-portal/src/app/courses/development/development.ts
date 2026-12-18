import { Component } from '@angular/core';
import { CourseService } from '../course';

@Component({
  imports: [],
  selector: 'app-development',
  styleUrl: './development.css',
  templateUrl: './development.html',
})
export class Development {
  courses: any[] = [];

  constructor(private courseService:CourseService){
    this.courses=this.courseService.getCoursesByCategory('Development');
  }
}
