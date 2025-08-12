import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { PropertyService } from '../../Services/PropertyService/property.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-property',
  imports: [RouterLink,ReactiveFormsModule, CommonModule, FormsModule],
  templateUrl: './add-property.component.html',
  styleUrl: './add-property.component.css'
})
export class AddPropertyComponent implements OnInit {
PropertyForm! : FormGroup;

  IsSuccess: boolean = false;
  isError: boolean = false;
  Message: string = '';
  DataType: Array<string> = ['String', 'Integer', 'Date' , 'DropDown'];
  constructor(private _PropertyService :PropertyService , private formbuilder : FormBuilder) { }

  ngOnInit(): void {
    this.PropertyForm = this.formbuilder.group({
      Name: ['',[Validators.required]],
      IsRequired: [false],
      Type: ['',[Validators.required]],
      Values: this.formbuilder.array([])
    });
    this.PropertyForm.get('Type')?.valueChanges.subscribe(value => {
      const valuesArray = this.PropertyForm.get('Values') as FormArray;
      if (value === 'DropDown') {
        if (valuesArray.length === 0) {
          this.addValue(); 
        }
      } else {
        valuesArray.clear(); 
      }
    });
  }
  onSubmit() {
   if (this.PropertyForm.valid) {
    this._PropertyService.AddProperty(this.PropertyForm.value).subscribe({
        next: (response) => {
          
          this.Message = response.message;
          this.displayAlert(this.Message, true);
        },
        error: (error) => {
          this.Message = error.error.message || 'An error occurred while adding the property.';
          this.displayAlert(this.Message, false);
        }
        
    });
   }else {
    this.Message = 'Please fill in all required fields correctly.';
    this.displayAlert(this.Message, false);
        }
  }
  get Values(): FormArray {
    return this.PropertyForm.get('Values') as FormArray;
  }
  asFormControl(control: AbstractControl): FormControl {
  return control as FormControl;
}

  addValue() {
    this.Values.push(this.formbuilder.control('', Validators.required));
  }

  removeValue(index: number) {
    this.Values.removeAt(index);
  }
  
  get Name() {
    return this.PropertyForm.get('Name');
  }
  get IsRequired() {
    return this.PropertyForm.get('IsRequired');
  }
  get Type() {
    return this.PropertyForm.get('Type');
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
  }, 2500); // نفس زمن الأنيميشن
} 
}
