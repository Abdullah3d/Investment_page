import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {

  // ✅ default project open
  activeProject: string = 'gg';

  // ✅ FULL DATA STRUCTURE (Client-ready)
  projects: any = {

    gg: {
      name: 'Green Grocery',
      tag: 'Retail Model',
      desc: 'A customer-focused retail ecosystem delivering authentic, chemical-free food products directly to consumers.',

      points: [
        'Sell products directly to end customers',
        'Focus on organic & safe food',
        'Revenue generated from daily retail sales',
        'Strong brand growth opportunity'
      ],

      roi: 'Up to 80%',
      duration: '12 Months',
      model: 'Mudaraba Partnership',
      risk: 'Depends on retail sales performance',
      bestFor: 'Growth-focused investors (higher return potential)'
    },

    horeca: {
      name: 'GG HoReCa',
      tag: 'B2B Supply Chain',
      desc: 'A business-to-business supply chain providing raw materials to hotels, restaurants, and cafes.',

      points: [
        'Bulk supply to restaurants & hotels',
        'Recurring business orders',
        'Lower marketing cost than retail',
        'Stable revenue model'
      ],

      roi: 'Competitive',
      duration: '6–12 Months',
      model: 'B2B Distribution',
      risk: 'Depends on client demand & contracts',
      bestFor: 'Stable income investors (lower risk)'
    }

  };

  // ✅ SCROLL
  scrollToForm() {
    const el = document.getElementById('investment-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}