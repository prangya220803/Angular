import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('binding_demo');

  name:string="Prangya";
  age:number=22;

  //for property binding
  btnheight=100;
  btnwidth=100;

  addProduct()
  {
    console.log("Product added successfully");
  }

  //for two-way binding
  firstname:string="Barsha";
}
