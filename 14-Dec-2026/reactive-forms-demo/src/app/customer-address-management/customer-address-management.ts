import { Component } from '@angular/core';
import { JsonPipe } from '@angular/common';
import{
  ReactiveFormsModule,
  FormGroup,
  FormControl,
  FormArray,
  Validators
}from '@angular/forms';


@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  selector: 'app-customer-address-management',
  styleUrl: './customer-address-management.css',
  templateUrl: './customer-address-management.html',
})




export class CustomerAddressManagement {

  customerForm = new FormGroup({

    name: new FormControl('', Validators.required),

    addresses: new FormArray([
      new FormControl('', Validators.required)
    ])

  });

  

  get address() {
    return this.customerForm.controls.addresses;
  }

  addAddress() {
    if (this.address.length<5){
      this.address.push(
      new FormControl('', Validators.required)
    );
    }
    else{
      alert ('You can add a maximum of 5 addresses only!');
    }
  }

  removeAddress(index: number) {
    this.address.removeAt(index);
  }

  successMessage = false;

  submitForm() {
    if (this.customerForm.valid) {
      console.log(this.customerForm.value);
      this.successMessage = true;
    }
  }

  resetForm(){
    this.customerForm.reset();

    this.address.clear();
    this.address.push(new FormControl('', Validators.required));
    this.successMessage=false;
  }

}

