import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
} from '@angular/forms';


@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-emp-work-experience',
  styleUrl: './emp-work-experience.css',
  templateUrl: './emp-work-experience.html',
})
export class EmpWorkExperience {

  ExperienceForm = new FormGroup({

    EmployeeName: new FormControl('', Validators.required),

    Email: new FormControl('', [Validators.required, Validators.email]),
    Experiences: new FormArray([
      this.createExperience()
    ])

  });

  createExperience() {

    return new FormGroup({

      Companyname: new FormControl('', Validators.required),
      
      Designation: new FormControl('',Validators.required),

      YearOfExperience: new FormControl('',Validators.required),

      PreviousSalary: new FormControl('',Validators.required)

    });

  }

  get Experience() {
    return this.ExperienceForm.controls.Experiences;
  }

  addExperience() {
    this.Experience.push(this.createExperience());
  }

  removeExperience(index: number) {
    this.Experience.removeAt(index);
  }

  get totalCompanies() {
  return this.Experience.length;
}

  get totalExperience() {

  let total = 0;

  for (let experience of this.Experience.controls) {

    total += Number(experience.controls.YearOfExperience.value) || 0;

  }

  return total;
}

  successMessage = false;

  submitForm() {
    if (this.ExperienceForm.valid && this.Experience.length > 0) {
      console.log(this.ExperienceForm.value);
      this.successMessage = true;
    }
  }

}




