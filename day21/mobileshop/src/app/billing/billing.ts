import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-billing',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './billing.html',
  styleUrls: ['./billing.css']
})
export class Billing {
@Input() billingData: any;

  get totalPrice() {
    return this.billingData
      ? this.billingData.price * this.billingData.quantity
      : 0;
  }
}