import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IStudent } from './student1';

@Injectable({
  providedIn: 'root'
})
//export class StudentService {
  //students = [
    //{"id" : 1001, "name" : "Prangya", "marks" : 90},
    //{"id" : 1002, "name" : "Pratyush", "marks" : 80},
    //{"id" : 1003, "name" : "Sujata", "marks" : 70},
    //{"id" : 1004, "name" : "Pramod", "marks" : 85},
    //{"id" : 1005, "name" : "Barsha", "marks" : 60}
   //];
//
   //constructor() { }
//
   //getStudents(){
    //return this.students;
   //}
//}
export class StudentService 
{
  private url: string = 'src/assets/student.json';
  constructor(private http: HttpClient) { }
  getStudents(): Observable<IStudent[]> {
      return this.http.get<IStudent[]>(this.url);
  }
}
