import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class MainService {

  BaseUrl = '';
  constructor( ) { 
    this.BaseUrl = 'https://localhost:7125/api/';
  }
}
