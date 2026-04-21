import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

declare var AOS: any;

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  imports: [CommonModule],
  styleUrl: './hero.css',
})
export class HeroComponent implements OnInit {

  showVideo = false;
  videoUrl!: SafeResourceUrl;

  constructor(private sanitizer: DomSanitizer) { }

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

  // ✅ OPEN MODAL VIDEO
  openVideo() {
    this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
      'https://www.youtube.com/embed/NC1LoyaORYA?autoplay=1'
    );
    this.showVideo = true;
  }

  // ✅ CLOSE MODAL
  closeVideo() {
    this.showVideo = false;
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