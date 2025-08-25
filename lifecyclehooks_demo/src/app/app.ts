import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div>
      <h1>{{data}}</h1>
      <h1>{{subtitle}}</h1>
    </div>
  `,
  styles: [`
    div {
      color: green;
    }
  `],
})
export class App implements OnInit {
  protected readonly title = signal('lifecyclehooks_demo');
  title1: string;
  subtitle: string = "";
  data: string = "";

  constructor() {
    this.title1 = "Welcome to Wipro";
  }

  ngOnInit(): void {
    this.data = "Welcome to Wipro";
    this.subtitle = "from ngOnInit";
  }
}