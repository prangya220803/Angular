import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Postscomponent } from './postcomponent/postcomponent';


@Component({
  selector: 'app-root',
  imports: [ CommonModule,Postscomponent],
  template:`<app-posts></app-posts>`,
  standalone: true,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('fetchdataapi_demo');
}
