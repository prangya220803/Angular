import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentComponent } from './student/student';

interface Student {
  name: string;
  age: number;
  course: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, CommonModule, StudentComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Student Management System');
  students: Student[] = [];
  student: Student = { name: '', age: 0, course: '' };
  editIndex: number | null = null;

  saveStudent() {
    if (this.editIndex === null) {
      // Add new student
      this.students.push({ ...this.student });
    } else {
      // Update existing student
      this.students[this.editIndex] = { ...this.student };
      this.editIndex = null;
    }
    this.student = { name: '', age: 0, course: '' }; // reset form
  }

  editStudent(index: number) {
    this.student = { ...this.students[index] };
    this.editIndex = index;
  }

  deleteStudent(index: number) {
    this.students.splice(index, 1);
  }

}
