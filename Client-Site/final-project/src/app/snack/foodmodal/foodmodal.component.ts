import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-foodmodal',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './foodmodal.component.html',
  styleUrls: ['./foodmodal.component.css']
})
export class FoodmodalComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
