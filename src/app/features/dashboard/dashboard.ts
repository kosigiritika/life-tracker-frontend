import { Component } from '@angular/core';
import {Calendar} from '../calendar/calendar';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [Calendar,RouterLink],
  standalone: true,
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {

}
