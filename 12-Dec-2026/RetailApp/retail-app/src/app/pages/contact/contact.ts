
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact {

  submitted = false;

  contactDetails = {
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  };

  onSubmit(contactForm: NgForm) {

    if (contactForm.valid) {

      console.log('Contact Form Details:', this.contactDetails);

      this.submitted = true;

      contactForm.resetForm();
    }
  }

}
