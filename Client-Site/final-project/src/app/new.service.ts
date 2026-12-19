import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
@Injectable()
export class NewService {

  constructor(private http: HttpClient) { }

  getNews() {
    return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getAllNewsREST'));
  }



}
