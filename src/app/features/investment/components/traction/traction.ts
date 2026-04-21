import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-traction',
  imports: [CommonModule],
  templateUrl: './traction.html',
  styleUrl: './traction.css',
})
export class Traction {
  stats = [
    { value: '10K+', label: 'Customers' },
    { value: '5 Cr+', label: 'Revenue' },
    { value: '50+', label: 'Partners' },
    { value: '3+', label: 'Years Experience' },
  ];
}
