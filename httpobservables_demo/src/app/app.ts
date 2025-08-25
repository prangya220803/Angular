import { Component, signal } from '@angular/core';


import { StudentDetails } from './student-details/student-details';
import { StudentMarks } from './student-marks/student-marks';
import { StudentService } from './student';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
import { Pipe,PipeTransform } from '@angular/core';
import { NgModule } from '@angular/core';
import {HttpClient} from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [BrowserModule,FormsModule,StudentDetails,StudentMarks],
  providers: [StudentService],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

  export class NamePipe implements PipeTransform {
    protected readonly title = signal('httpobservables_demo');
    @Pipe({
    name: 'namePipe',
    standalone: true
  })
    transform(value : string, defaultValue : string) : string{
      if(value != ""){
        return value;
      }else {
        return defaultValue;
      }
      
    }
  }
  @NgModule({
    declarations: [],
    imports: [BrowserModule,FormsModule],
    providers: [],
    bootstrap: [App]
  })
export class App {
  title = 'httpobservables_demo';
  constructor() {
    console.log('App component initialized');
  }
}
