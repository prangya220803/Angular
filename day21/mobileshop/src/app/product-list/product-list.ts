import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css']
})
export class ProductList {
  @Output() productSelected = new EventEmitter<any>();

  products = [
    { name: 'Mobile 1', price: 10000, imageUrl: 'mobile1.jpg' },
    { name: 'Mobile 2', price: 12000, imageUrl: 'mobile2.jpg' },
    { name: 'Mobile 3', price: 15000, imageUrl: 'mobile3.jpg' },
    { name: 'Mobile 4', price: 18000, imageUrl: 'mobile4.jpg' },
    { name: 'Mobile 5', price: 20000, imageUrl: 'mobile5.jpg' }
    
  ];
  successMessage: string = '';
  selectProduct(product: any, customerName: string, customerAddress: string) {
    if (!customerName || !customerAddress) {
    this.successMessage = "⚠️ Please enter customer name and address before placing the order.";
    return;
  }

  this.productSelected.emit({ ...product, quantity: 1 });

  this.successMessage = `
    ✅ Thank You, ${customerName}!
    Your order for "${product.name}" has been placed successfully.
    💰 Total Amount: ₹${product.price}
    📦 Happy to serve you! Your products will be packed soon with love ❤️
    🚚 Delivery Address: ${customerAddress}
  `;

  // Optional: 3 seconds ke baad message hide karna
  //setTimeout(() => {
    //this.successMessage = '';
  //}, 3000);

}
}