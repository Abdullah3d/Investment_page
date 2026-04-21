import { Component } from '@angular/core';

@Component({
  selector: 'app-why-invest',
  imports: [],
  templateUrl: './why-invest.html',
  styleUrl: './why-invest.css',
})
export class WhyInvest {
  scrollToForm() {
    const el = document.getElementById('investment-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
