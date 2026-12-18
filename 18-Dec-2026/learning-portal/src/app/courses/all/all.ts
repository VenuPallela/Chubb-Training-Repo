import { Component } from '@angular/core';
import { CourseService } from '../course';

@Component({
  selector: 'app-all',
  imports: [],
  templateUrl: './all.html',
  styleUrl: './all.css'
})
export class All {
  courses: any[] = [];

  constructor(private courseService: CourseService) {
    this.courses = this.courseService.getAllCourses();
  }
}