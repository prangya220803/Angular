import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Student {
  name: string;
  age: number;
  course: string;
}

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './student.html',
  styleUrl: './student.css'
})
export class StudentComponent {
  title = 'Student Management System';
  students: Student[] = [];
  student: Student = { name: '', age: 0, course: '' };
  editIndex: number | null = null;

  saveStudent() {
    if (this.editIndex === null) {
      this.students.push({ ...this.student });
    } else {
      this.students[this.editIndex] = { ...this.student };
      this.editIndex = null;
    }
    this.student = { name: '', age: 0, course: '' };
  }

  editStudent(index: number) {
    this.student = { ...this.students[index] };
    this.editIndex = index;
  }

  deleteStudent(index: number) {
    this.students.splice(index, 1);
  }

}
