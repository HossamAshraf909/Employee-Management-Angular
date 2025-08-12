import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Form, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmployeeService } from '../../Services/EmployeeService/employee.service';
import { PropertyService } from '../../Services/PropertyService/property.service';
import { RouterLink } from '@angular/router';
import { IAddEmployee } from '../../Interfaces/IEmployee/iadd-employee';

@Component({
  selector: 'app-add-employee',
  imports: [CommonModule,ReactiveFormsModule,RouterLink],
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.css'
})
export class AddEmployeeComponent implements OnInit {

  EmployeeForm! : FormGroup
  EmployeeProperties: Array<{
    propName: string;
    isRequired: boolean;
    type: string;
    propValues: Array<string | number | Date | null>;
  }> = [];  
  DropdownProperties: Array<{
    propName: string;
    isRequired: boolean;
    propValues: Array<string | number | Date | null>;
  }> = []; 
  IsSuccess: boolean = false;
  isError: boolean = false;
  Message: string = '';
  constructor(private _EmployeeService:EmployeeService ,private _Formbuilder:FormBuilder,private PropertyService:PropertyService) {}
  ngOnInit(): void {
    this.PropertyService.getProperties().subscribe({
      next: (response) => {
        this.EmployeeProperties = response.data;
        console.log('Properties fetched successfully:', this.EmployeeProperties);
        this.buildFormWithProperties();
      },
      error: (error) => {
        console.error('Error fetching properties:', error);
      }
    });
 
    this.EmployeeForm = this._Formbuilder.group(
      {
        Name: ['',[Validators.required, Validators.minLength(3)]],
      }
    )
  }
  buildFormWithProperties() {
    this.EmployeeProperties.forEach((property) => {
      const control = this._Formbuilder.control(
        null,
        property.isRequired ? Validators.required : null
      );
      this.EmployeeForm.addControl(property.propName, control);
    });
  }
  getControl(controlName: string) {
  return this.EmployeeForm.get(controlName);
}
    onSubmit() {
      console.log('Form submitted:', this.EmployeeForm.value);
    if (this.EmployeeForm.valid) {
     const employeeData: IAddEmployee = {
          name: this.EmployeeForm.value.Name,
          props: this.EmployeeProperties.map(prop => {
              let value = this.EmployeeForm.value[prop.propName];

            if (prop.type === 'Integer' && value !== null && value !== '') {
               value = value.toString(); 
              }
           return {
              propName: prop.propName,
              isRequired: prop.isRequired,
             propValues: [value]
          };
  })
};
      console.log('Employee Data:', employeeData);
        this._EmployeeService.addEmployee(employeeData).subscribe({
        next: (response) => {
          console.log('Employee added successfully:', response);
          this.IsSuccess = true;
          this.Message = response.message;
        },
        error: (error) => {
          console.error('Error adding employee:', error);
          this.isError = true;
          this.Message = error.error.message || 'An error occurred while adding the employee.';
        }
    });
    } else {
      console.error('Form is invalid. Please fill in all required fields.');
      this.IsSuccess = false;
    }
    
  }
  get EmployeeName() {
    return this.EmployeeForm.get('Name');
  }
  showAlert: boolean = false;

displayAlert(message: string, isSuccess: boolean) {
  this.Message = message;
  this.IsSuccess = isSuccess;
  this.isError = !isSuccess;
  this.showAlert = true;

  setTimeout(() => {
    this.showAlert = false;
    this.Message = '';
    this.IsSuccess = false;
    this.isError = false;
  }, 2500);  
} 
}
