import { Component } from '@angular/core';

@Component({
  selector: 'app-student-marks',
  imports: [],
  templateUrl: './student-marks.html',
  styleUrl: './student-marks.css'
})
export class StudentMarks {
    public students = [
    {"id" : 1001, "name" : "Prangya", "marks" : 90},
    {"id" : 1002, "name" : "Pratyush", "marks" : 80},
    {"id" : 1003, "name" : "Sujata", "marks" : 70},
    {"id" : 1004, "name" : "Pramod", "marks" : 85},
    {"id" : 1005, "name" : "Barsha", "marks" : 60}
   ];

   constructor() { }

   ngOnInit() {
  }
}
