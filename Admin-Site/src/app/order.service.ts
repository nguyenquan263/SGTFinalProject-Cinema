import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

declare var $: any;
@Injectable()
export class OrderService {

  constructor(private http: HttpClient) { }

  getOrders() {
    return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getAllOrdersREST'));
  }

  getOrdersNew() {
    return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getAllOrdersNewREST'));
  }

  getOrdersbyTime() {
    return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getAllOrdersbyTimeREST'));
  }

  getRevenue1() {
    return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getAllmovieshowRevenue'));
  }

  getRevenue2() {
    return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getAllorderRevenue'));
  }

  expireOrders(id:number) {
    return firstValueFrom(this.http.get('http://localhost:8080/QuanPhongGroup/expireOrder/'+id, { responseType: 'text' }));
  }


  updateOrder(order: any) {

      let newOrder = {
        id: order.id,
        code: order.code,
        orddate: order.ordDate,
        ordtime: order.ordTime,
        empid: order.empid,
        cusid: order.cusid,
        status: order.status
      };

      $.ajax({
        url: 'http://localhost:8080/QuanPhongGroup/updateOrderREST',
        type: 'POST',
        dataType: 'html',
        contentType: 'application/x-www-form-urlencoded; charset=UTF-8',
        data: newOrder,
        success: function (result) {
          alert('Update successfully!');
          setTimeout(() => {
            location.reload();
          }, 2000);
        },
        error: function (result) {
          alert('SOMETHING WRONG!!!');
        }
      });

  }

}
