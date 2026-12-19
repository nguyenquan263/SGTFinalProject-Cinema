import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable()
export class SeatService {

  constructor(private http: HttpClient) { }

  getSeatIDByRCRID(row: string, column: string, roomid: string) {
    this.http.get<any>('http://localhost:8080/QuanPhongGroup//getSeatRESTbyRowColumnRoom/'+row+'&'+column+'&'+roomid)
    .subscribe(seat => {return seat});
  }

}
