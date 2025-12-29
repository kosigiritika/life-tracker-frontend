import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar',
  standalone: true,
  imports: [CommonModule],   // <-- this line fixes ngFor / ngIf
  templateUrl: './calendar.html',
  styleUrls: ['./calendar.css']
})
export class Calendar {
  currentDate = new Date();
  monthName = this.currentDate.toLocaleString('default', { month: 'long' });
  year = this.currentDate.getFullYear();

  firstDay = new Date(this.year, this.currentDate.getMonth(), 1).getDay();
  daysInMonth = new Date(this.year, this.currentDate.getMonth() + 1, 0).getDate();

  datesArray: (number | null)[] = [];

  constructor() {
    for (let i = 0; i < this.firstDay; i++) {
      this.datesArray.push(null);
    }
    for (let i = 1; i <= this.daysInMonth; i++) {
      this.datesArray.push(i);
    }
  }
  goToPreviousMonth() {
    // Move month backward
    this.currentDate = new Date(this.year, this.currentDate.getMonth() - 1, 1);
    this.updateCalendar();
  }

  goToNextMonth() {
    // Move month forward
    this.currentDate = new Date(this.year, this.currentDate.getMonth() + 1, 1);
    this.updateCalendar();
  }
  updateCalendar() {
    this.monthName = this.currentDate.toLocaleString('default', { month: 'long' });
    this.year = this.currentDate.getFullYear();

    this.firstDay = new Date(this.year, this.currentDate.getMonth(), 1).getDay();
    this.daysInMonth = new Date(this.year, this.currentDate.getMonth() + 1, 0).getDate();

    this.datesArray = [];
    for (let i = 0; i < this.firstDay; i++) {
      this.datesArray.push(null);
    }
    for (let i = 1; i <= this.daysInMonth; i++) {
      this.datesArray.push(i);
    }
  }

}
