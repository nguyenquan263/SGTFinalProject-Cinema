import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
declare var $: any;
@Component({
  selector: 'app-news',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.css']
})
export class NewsComponent implements OnInit {
  currNew: any;
  constructor(private http: HttpClient, private cookies: CookieService) { }

  ngOnInit() {
      this.http.get<any>('http://localhost:8080/QuanPhongGroup/getNewREST/' + this.cookies.get('clickedNewID'))
      .subscribe(currNew => {
        this.currNew = currNew;
        console.log(this.currNew);
      });

    setTimeout(() => {
      $('#newdetail').append(this.currNew.detail);
    }, 1000);
  }

}
