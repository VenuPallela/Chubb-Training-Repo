
import { Component, input, output } from '@angular/core';

export interface StudentMarks {
  mathematics: number;
  science: number;
  english: number;
}

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class Student {

  marks = input<StudentMarks>({
    mathematics: 75,
    science: 80,
    english: 85
  });

  marksChange = output<StudentMarks>();

  changeMark(subject: keyof StudentMarks, value: number) {
    const updatedMarks = {
      ...this.marks(),
      [subject]: Math.max(
        0,
        Math.min(100, this.marks()[subject] + value)
      )
    };

    this.marksChange.emit(updatedMarks);
  }

  resetMarks() {
    this.marksChange.emit({
      mathematics: 75,
      science: 80,
      english: 85
    });
  }
}
