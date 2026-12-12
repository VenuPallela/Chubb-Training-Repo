import { Component } from '@angular/core';
import { Student, StudentMarks } from './student/student';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Student],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  studentName = 'Arjun Kumar';

  studentMarks: StudentMarks = {
    mathematics: 75,
    science: 80,
    english: 85
  };

  updateMarks(updatedMarks: StudentMarks) {
    this.studentMarks = updatedMarks;
  }

  get totalMarks(): number {
    return this.studentMarks.mathematics +
           this.studentMarks.science +
           this.studentMarks.english;
  }

  get percentage(): number {
    return (this.totalMarks / 300) * 100;
  }

  get result(): string {
    return Object.values(this.studentMarks)
      .every(mark => mark >= 35) ? 'PASS' : 'FAIL';
  }
}