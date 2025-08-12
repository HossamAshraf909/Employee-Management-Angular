import { Injectable } from '@angular/core';
import { MainService } from '../MainService/main.service';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IReadProperty } from '../../Interfaces/IProperty/iread-property';
import { IAddProperty } from '../../Interfaces/IProperty/iadd-property';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  baseUrl = ''; 
  constructor(private _MainService:MainService , private _httpClient : HttpClient) {
      this.baseUrl = this._MainService.BaseUrl + 'property';
   }
   getProperties() : Observable<IReadProperty> {
    return this._httpClient.get<IReadProperty>(this.baseUrl);
   }
  AddProperty(property: IAddProperty): Observable<any> {
    return this._httpClient.post<IAddProperty>(this.baseUrl, property);
  }
}
