import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
@Injectable()
export class MovieshowService {

  constructor(private http: HttpClient) { }

  getMovieShows() {
    return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getAllMovieShowsActiveREST'));
  }

  getMovieShowsbyMovieID(id: number){
    return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getMovieShowRESTbyMovieID/'+id));
  }

}
