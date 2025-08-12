import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, observable } from 'rxjs';
import { IReadEmployee } from '../../Interfaces/IEmployee/iread-employee';
import { IAddEmployee } from '../../Interfaces/IEmployee/iadd-employee';
import { MainService } from '../MainService/main.service';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private baseUrl= ''
  constructor ( private _httpClient:HttpClient, private _MainService: MainService) {
    this.baseUrl = this._MainService.BaseUrl + 'employee';
  }

  getEmployees():Observable<IReadEmployee>{
    return this._httpClient.get<IReadEmployee>(this.baseUrl);
  }
  addEmployee(employee: IAddEmployee): Observable<any> {
    return this._httpClient.post<any>(this.baseUrl, employee);
  }

}
