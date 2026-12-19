import {Injectable} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

@Injectable()

export class snackService {
    constructor(private http: HttpClient){}

    getSnacks(){
        return firstValueFrom(this.http.get<any>('http://localhost:8080/QuanPhongGroup/getAllSnacksREST'));
    }

}