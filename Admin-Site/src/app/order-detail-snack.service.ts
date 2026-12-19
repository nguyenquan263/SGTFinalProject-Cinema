import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

declare var $: any;
@Injectable()
export class OrderDetailSnackService {

  constructor(private http: HttpClient) { }

  getsnackOrders() {
    return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getAllOrderDetailSnacksREST'));
  }


}
