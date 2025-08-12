import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { IReadEmployee } from '../../Interfaces/IEmployee/iread-employee';
import { EmployeeService } from '../../Services/EmployeeService/employee.service';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-read-employee',
  imports: [CommonModule,RouterLink],
  templateUrl: './read-employee.component.html',
  styleUrl: './read-employee.component.css'
})
export class ReadEmployeeComponent implements OnInit {
  EmployeeList: Array<{
  id: number;
  name: string;
  empPropertiesValues: Array<{
      propName: string;
      isRequired: boolean;
      propValues: Array<string | number | Date | null>;
    }>;
}> = [];
 properties: Array<{
    propName: string;
    isRequired: boolean;
    propValues: Array<string | number | Date | null>;
  }> = [];
  constructor(private _EmployeeService: EmployeeService) {
  }
  ngOnInit(): void {
    this._EmployeeService.getEmployees().subscribe({
      next: (response) => {
        this.EmployeeList = response.data;
        this.properties = this.EmployeeList.length > 0 ? 
        this.EmployeeList.flatMap(p=> p.empPropertiesValues ?? [])
        .filter((prop, index, self) =>
        index === self.findIndex(p2 => p2.propName === prop.propName)
      ) : [];
        console.log('Employee data fetched successfully:', this.EmployeeList , this.properties);
      },
      error: (error) => {
        console.error('Error fetching employee data:', error);
      }
    });
  }
hasPropertyValue(employee: any, propName: string): boolean {
  return !!employee.name &&
    !!employee.empPropertiesValues?.find((p: any) => p?.propName === propName);
}

getPropertyValue(employee: any, propName: string): string {
  return (
    employee.empPropertiesValues?.find((p: any) => p?.propName === propName)
      ?.propValues[0] ?? 'N/A'
  );
}

}
