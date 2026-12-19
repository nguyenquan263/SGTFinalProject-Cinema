import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-checkout-confirm',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: './checkout-confirm.component.html',
  styleUrls: ['./checkout-confirm.component.css']
})
export class CheckoutConfirmComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
