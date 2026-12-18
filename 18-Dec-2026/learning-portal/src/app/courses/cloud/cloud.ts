import { Component } from '@angular/core';
import { CourseService } from '../course';
@Component({
  imports: [],
  selector: 'app-cloud',
  styleUrl: './cloud.css',
  templateUrl: './cloud.html',
})
export class Cloud {
  courses: any[] = [];
  
    constructor(private courseService:CourseService){
      this.courses=this.courseService.getCoursesByCategory('Cloud');
    }
}
