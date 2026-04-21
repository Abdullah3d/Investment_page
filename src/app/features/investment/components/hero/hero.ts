import { Component, HostListener, OnInit } from '@angular/core';

declare var AOS: any;
@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class HeroComponent implements OnInit {

  ngOnInit() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 1000,
        easing: 'ease-out-back',
        once: true,
        offset: 50
      });
    }
  }

  scrollToForm() {
    const el = document.getElementById('investment-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  openVideo() {
    window.open('https://youtu.be/NC1LoyaORYA', '_blank');
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const offset = window.pageYOffset;
    const blobs = document.querySelectorAll('.animate-blob');
    blobs.forEach((blob: any, index) => {
      const speed = (index + 1) * 0.1;
      blob.style.transform = `translateY(${offset * speed}px)`;
    });
  }
}