import { Routes } from '@angular/router';
import { ReadEmployeeComponent } from './Components/read-employee/read-employee.component';
import { AddEmployeeComponent } from './Components/add-employee/add-employee.component';
import { AddPropertyComponent } from './Components/add-property/add-property.component';

export const routes: Routes = [
{path: '', redirectTo: 'read-employee', pathMatch: 'full'},
{path: 'read-employee', component: ReadEmployeeComponent },
{path: 'add-employee', component:AddEmployeeComponent},
{path: 'add-property', component:AddPropertyComponent},
];
