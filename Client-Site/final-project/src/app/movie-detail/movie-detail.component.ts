import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
@Component({
  selector: 'app-movie-detail',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './movie-detail.component.html',
  styleUrls: ['./movie-detail.component.css'],
  providers: [CookieService,]
})
export class MovieDetailComponent implements OnInit {
  currentID = null;
  currentMovie: any;
  constructor(private cookies: CookieService, private http: HttpClient, private router: Router) {

  }

  ngOnInit() {
    // this.currentMovie = this.MDS.getMovie(this.cookies.get('clickedMovieID'));
    // console.log(this.currentMovie);
    return this.http.get<any>('http://localhost:8080/QuanPhongGroup/getMovieREST/' + this.cookies.get('clickedMovieID'))
      .subscribe(currentMovie => {
        this.currentMovie = currentMovie;
      });
  }

  goTicket() {
    let signedCusID = this.cookies.get("signedCusID");
    if (signedCusID !== "") {
      this.router.navigate(['./ticket']);
    } else alert("Please Log In");
  }

}
