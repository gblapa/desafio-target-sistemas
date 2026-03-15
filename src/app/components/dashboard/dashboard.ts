import { Component } from '@angular/core';
import { CardQ1Component } from '../card-q1/card-q1';
import { CardQ2Component } from '../card-q2/card-q2';
import { CardQ3Component } from '../card-q3/card-q3';
import { CardQ4Component } from '../card-q4/card-q4';
import { CardQ5Component } from '../card-q5/card-q5';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CardQ1Component, CardQ2Component, CardQ3Component, CardQ4Component, CardQ5Component],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent { }
