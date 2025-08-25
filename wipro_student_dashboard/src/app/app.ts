import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>{{ title }}</h1>

    <button (click)="toggleFees()">
      {{ showFees ? 'Hide Fees' : 'Show Fees' }}
    </button>

    <ul>
      @for (student of students; track student.name) {
        <li>
          <strong>{{ student.name }}</strong>({{ student.gender }})<br>
          DOB: {{ student.dob | date: 'longDate' }}<br>

          @if (showFees) {
            <span [style.color]="student.fee > 7000 ? 'green' : 'red'">
              Fee: {{ student.fee | currency:'INR':'symbol':'1.2-2' }}
            </span>
          }
        </li>
      }
    </ul>
  `,
  styles: [`
    h1 {
      font-family: Arial, sans-serif;
    }
    button {
      margin-bottom: 15px;
      padding: 5px 10px;
    }
    li {
      margin: 10px 0;
    }
  `]
})
export class App {
  title = 'Wipro Student Dashboard';
  showFees = false;

  students = [
    { name: 'Pratyush', gender: 'male', dob: new Date(1988, 11, 8), fee: 1234.56 },
    { name: 'Prangya', gender: 'female', dob: new Date(1989, 9, 14), fee: 6666.00 },
    { name: 'Sujata', gender: 'female', dob: new Date(1992, 6, 24), fee: 6543.15 },
    { name: 'Akash', gender: 'male', dob: new Date(1990, 7, 19), fee: 9000.50 }
  ];

  toggleFees() {
    this.showFees = !this.showFees;
  }
}