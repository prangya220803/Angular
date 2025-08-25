import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard-container">
      <h1>{{ title }}</h1>

      <button class="toggle-btn" (click)="toggleFees()">
        {{ showFees ? 'Hide Fees' : 'Show Fees' }}
      </button>

      <div class="student-list">
        @for (student of students; track student.name) {
          <div class="student-card">
            <div class="card-header">
              <div class="avatar">{{ student.name.charAt(0) }}</div>
              <div>
                <h2>{{ student.name }}</h2>
                <span class="gender">({{ student.gender }})</span>
              </div>
            </div>

            <div class="student-info">
              <p><strong>DOB:</strong> {{ student.dob | date: 'longDate' }}</p>

              @if (showFees) {
                <p class="fee" [ngClass]="student.fee > 7000 ? 'high-fee' : 'low-fee'">
                  <strong>Fee:</strong> {{ student.fee | currency:'INR':'symbol':'1.2-2' }}
                </p>
              }
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    /* Container */
    .dashboard-container {
      max-width: 800px;
      margin: 40px auto;
      padding: 20px;
      font-family: 'Poppins', sans-serif;
    }

    /* Title */
    h1 {
      text-align: center;
      font-size: 28px;
      font-weight: 600;
      background: linear-gradient(to right, #007bff, #00c6ff);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 25px;
    }

    /* Button */
    .toggle-btn {
      display: block;
      margin: 0 auto 25px;
      background: linear-gradient(45deg, #007bff, #00c6ff);
      color: white;
      padding: 10px 20px;
      border: none;
      border-radius: 30px;
      font-size: 14px;
      cursor: pointer;
      transition: 0.3s ease;
    }
    .toggle-btn:hover {
      background: linear-gradient(45deg, #0056b3, #0094cc);
      transform: scale(1.05);
    }

    /* Student list */
    .student-list {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 20px;
    }

    /* Card */
    .student-card {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 10px rgba(0,0,0,0.1);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .student-card:hover {
      transform: translateY(-5px);
      box-shadow: 0 6px 15px rgba(0,0,0,0.15);
    }

    /* Card header */
    .card-header {
      display: flex;
      align-items: center;
      gap: 15px;
      background: linear-gradient(45deg, #007bff, #00c6ff);
      color: white;
      padding: 15px;
    }
    .card-header h2 {
      font-size: 18px;
      margin: 0;
    }
    .gender {
      font-size: 13px;
      opacity: 0.85;
    }

    /* Avatar */
    .avatar {
      background: rgba(255,255,255,0.3);
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      font-weight: bold;
    }

    /* Info */
    .student-info {
      padding: 15px;
      font-size: 14px;
      color: #555;
    }

    /* Fee colors */
    .fee {
      font-weight: bold;
      margin-top: 8px;
    }
    .high-fee {
      color: green;
    }
    .low-fee {
      color: red;
    }
  `]
})
export class App {
  title = 'Wipro Student Dashboard';
  showFees = false;

  students = [
    { name: 'Pramod', gender: 'male', dob: new Date(1988, 11, 8), fee: 1234.56 },
    { name: 'Akash', gender: 'male', dob: new Date(1989, 9, 14), fee: 6666.00 },
    { name: 'Sony', gender: 'female', dob: new Date(1992, 6, 24), fee: 6543.15 },
    { name: 'Barsha', gender: 'female', dob: new Date(1990, 7, 19), fee: 9000.50 },
    { name: 'Honey', gender: 'female', dob: new Date(1990, 7, 19), fee: 6000.50 },
    { name: 'Pamu', gender: 'male', dob: new Date(1990, 7, 19), fee: 9000.50 }

  ];

  toggleFees() {
    this.showFees = !this.showFees;
  }
}
