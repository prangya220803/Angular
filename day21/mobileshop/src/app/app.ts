import { Component } from '@angular/core';
import { ProductList } from './product-list/product-list';
import { Billing } from './billing/billing';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ProductList, Billing],
  template: `
    <h1>Mobile Shop</h1>
    <app-product-list (productSelected)="onProductSelected($event)"></app-product-list>
    <app-billing [billingData]="billingData"></app-billing>
  `,
  styles: [`
    h1 {
      text-align: center;
      color: darkblue;
    }
  `]
})
export class App {
  billingData: any = null;
  onProductSelected(data: any) {
    this.billingData = data;
  }
 }