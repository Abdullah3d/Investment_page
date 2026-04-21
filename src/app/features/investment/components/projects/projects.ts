import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {

  // ✅ default open
  activeProject: string = 'gg';

  scrollToForm() {
    const el = document.getElementById('investment-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }
}