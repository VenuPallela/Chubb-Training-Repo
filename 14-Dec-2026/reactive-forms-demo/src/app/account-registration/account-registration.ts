 import { Component } from '@angular/core';

import {
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

@Component({
  selector: 'app-account-registration',
  imports: [ReactiveFormsModule],
  templateUrl: './account-registration.html',
  styleUrl: './account-registration.css'
})
export class AccountRegistration {

  registrationForm = new FormGroup({

    username: new FormControl('', [
      Validators.required,
      this.noSpaces
    ]),

    mobileNumber: new FormControl('',[
      this.validateMobileNumber
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(6)
    ]),

    confirmPassword: new FormControl('', [
      Validators.required
    ])

  }, {
    validators: this.passwordMatch
  });


  noSpaces(control: AbstractControl): ValidationErrors | null {

    if (control.value?.includes(' ')) { // null.includes(' ') will throw an error if control.value is null or undefined, so we use optional chaining (?.) to safely check for spaces
      return { spacesNotAllowed: true };
    }

    return null;
  }


  validateMobileNumber(control: AbstractControl): ValidationErrors | null {

  const mobile = control.value;

  // 1. Check whether the mobile number is empty
  if (!mobile || mobile.trim() === '') {
    return { required: true };
  }

  // 2. Check whether it contains exactly 10 digits
  if (!/^[0-9]{10}$/.test(mobile)) {
    return { invalidLength: true };
  }

  // 3. Check whether it starts with zero
  if (mobile.startsWith('0')) {
    return { startsWithZero: true };
  }

  return null;
}


  passwordMatch(control: AbstractControl): ValidationErrors | null {

    let password = control.get('password')?.value;

    let confirmPassword = control.get('confirmPassword')?.value;

    if (password !== confirmPassword) {
      return { passwordMismatch: true };
    }

    return null;
  }


  


  register() {
    if (this.registrationForm.valid) {
      console.log('Registration Successful');
    }
  }

}         