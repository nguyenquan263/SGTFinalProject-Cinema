import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { NewService } from '../new.service';
import { HttpClient } from '@angular/common/http';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
declare var $: any;
@Component({
  selector: 'app-new-panel',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './new-panel.component.html',
  styleUrls: ['./new-panel.component.css'],
  providers: [NewService,CookieService]
})
export class NewPanelComponent implements OnInit {

  news: any;
  id='';
  Newday = '';
  title = '';
  imageLink = '';
  detail = '';
  time = '';
  de = '';
  empName = '';
  // referenced by the template only
  name: any;
  day: any;
  imagelink1: any;
  // HTML of the Froala editors (bound with [(froalaModel)])
  content = '';
  constructor(private newService: NewService, private cookies: CookieService, private http: HttpClient, private router: Router) { }
  ngOnInit() {
    this.empName=this.cookies.get('loginEmployee');
    $(document).ready(function () {
      $('table').DataTable();

      //-------------------------------------------
      $('#NewdayTF').daterangepicker({
        singleDatePicker: true,
        showDropdowns: true,
        locale: {
          format: 'YYYY-MM-DD'
        }
      });
      $('#cNewdayTF').daterangepicker({
        singleDatePicker: true,
        showDropdowns: true,
        locale: {
          format: 'YYYY-MM-DD'
        }
      });
    });
      //--------------------------------------------

      this.newService.getNews()
        .then(news => {
          this.news = news;
          console.log(news);
        })
        .catch(err => console.log(err));

  }
  openaddNew(){
    this.title = '';
    this.content = '';
  }
  addNews() {
      let SysTime = new Date();
      let inputNew = {
        title : this.title,
        imagelink1: this.imageLink,
        postdate : SysTime.getFullYear() + '-' + (SysTime.getMonth()+1) + '-' + SysTime.getDate(),
        posttime : SysTime.getHours() + ':' + SysTime.getMinutes() + ':' + SysTime.getMinutes(),
        detail : this.content + '',
        employeeId: this.cookies.get('loginEmployeeID'),
        status : 0,
      };
      console.log(inputNew);
    this.newService.addNews(inputNew);
    
  }
  openEditnew(id: number) {

    //---------------------------------------------------------------------

    var i: number
    var targetNew: any;

    for (i = 0; i < this.news.length; i++) {
      if (id === this.news[i].id) {
        targetNew = this.news[i];
        break;

      }
    }
  
    //---------------------------------------------------------------------
    $('#cNewidTF').val(targetNew.id);
    $('#cNewtitlebTF').val(targetNew.title);
    $('#cNewstatusDDL').val(targetNew.status);
    
    $('#cNewimageLinkTF').val(targetNew.imageLink1);
    $('#cCusstatusDDL').trigger('change')
    this.content = targetNew.detail;
    this.title = targetNew.title;
    this.id = targetNew.id;
  }
  updateNew() {
  let SysTime = new Date();
  let newNew = {
    id: $('#cNewidTF').val(),
    imageLink1:$('#cNewimageLinkTF').val(),
    title : $('#cNewtitlebTF').val(),
    postdate : SysTime.getFullYear() + '-' + (SysTime.getMonth()+1) + '-' + SysTime.getDay(),
    posttime : SysTime.getHours() + ':' + SysTime.getMinutes() + ':' + SysTime.getMinutes(),
    detail : this.content + '',
    employeeId: 1,
    status: $('#cNewstatusDDL :selected').val()
  };
    this.newService.updateNews(newNew);
    
  }

  deleteNew() {
    let selectedID = $('#cNewidTF').val();
    this.newService.deleteNew(selectedID);
    
    
  }
  signOut(){
    this.cookies.set('loginEmployeeID', '');
    this.cookies.set('loginEmployee', '');
    this.router.navigate(['./']);
  }
}
