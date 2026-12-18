import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CourseService {

  courses = [
    { id: 101, name: 'Angular Fundamentals', category: 'Development', duration: '40 Hours', fee: '₹5,000' },
    { id: 102, name: 'Python Programming', category: 'Development', duration: '45 Hours', fee: '₹5,500' },
    { id: 103, name: 'AWS Cloud Practitioner', category: 'Cloud', duration: '30 Hours', fee: '₹4,000' },
    { id: 104, name: 'Azure Fundamentals', category: 'Cloud', duration: '35 Hours', fee: '₹4,500' },
    { id: 105, name: 'MySQL Database', category: 'Database', duration: '25 Hours', fee: '₹3,500' },
    { id: 106, name: 'React Fundamentals', category: 'Development', duration: '35 Hours', fee: '₹4,500' }

  ];

  getAllCourses() {
    return this.courses;
  }

  getCoursesByCategory(category: string) {
    return this.courses.filter(course => course.category === category);
  }
}