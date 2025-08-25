import { Component } from '@angular/core';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class ProductComponent {
      productName: string;
      productPrice: number; 
      message: string = 'Hello from Product!';
      constructor() {
        this.productName = 'Laptop';
        this.productPrice = 400;
      }
      displayMessage(): void {
        document.write(this.message);
      }
}