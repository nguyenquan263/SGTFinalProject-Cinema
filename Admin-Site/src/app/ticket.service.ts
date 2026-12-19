import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
@Injectable()
export class TicketService {

  constructor(private http: HttpClient) { }

  getTickets() {
    return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getAllTicketsREST'));
  }

  

}