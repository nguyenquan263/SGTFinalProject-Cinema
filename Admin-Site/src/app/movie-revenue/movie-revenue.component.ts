import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-movie-revenue',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './movie-revenue.component.html',
  styleUrls: ['./movie-revenue.component.css']
})
export class MovieRevenueComponent implements OnInit {

  constructor() { }

  ngOnInit() {

  }

}
