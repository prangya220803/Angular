import { Component,OnInit } from '@angular/core';
import { StudentService } from './../student';

@Component({
  selector: 'app-student-details',
  imports: [],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails {
   /*public students = [
    {"id" : 1001, "name" : "Prangya", "marks" : 90},
    {"id" : 1002, "name" : "Pratyush", "marks" : 80},
    {"id" : 1003, "name" : "Sujata", "marks" : 70},
    {"id" : 1004, "name" : "Pramod", "marks" : 85},
    {"id" : 1005, "name" : "Barsha", "marks" : 60}
   ];*/

   constructor(private studentService: StudentService) { }

   ngOnInit() {
      this.studentService.getStudents().subscribe(data => this.student = data);
  }
}
