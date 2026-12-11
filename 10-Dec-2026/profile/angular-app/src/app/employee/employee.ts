import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [FormsModule],
  selector: 'app-employee',
  styleUrl: './employee.css',
  templateUrl: './employee.html',
})
// export class Employee {
//   employeeId=101;
//   employeeName='Rahul Sharma';
//   designation='Software Architect';
//   experience=18;
//   salary=85000;
//   department='IT';
// }


export class Employee{

  //property binding
  // isDisabled=true;
  // website='https://angular.dev';


//event binding
  // salary=85000;

  // increaseSalary(){
  //   this.salary=this.salary+5000;
  // }

  // decreaseSalary(){
  //   this.salary=this.salary-5000;
  // }

  // resetSalary(){
  //   this.salary=85000;
  // }



  //1 way data binding --Interpolation--backend to frontend 
  //2 way data binding --ngModel--frontend to backend
  // employeeId=101;
  // employeeName='Rahul Sharma';
  // designation='Software Architect';
  // experience=18;
  // salary=85000;
  // department='IT';

  // updateEmployeeDetails(){
  //   console.log('Employee details updated successfully');
    
  // }






}