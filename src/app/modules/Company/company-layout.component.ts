import {
  AfterViewInit,
  Component,
  ViewChild,
  ElementRef,
  HostListener,
  OnInit,
} from '@angular/core';
import { CompanyService } from './services/company-service.service';

@Component({
  selector: 'app-company-layout',
  templateUrl: './company-layout.component.html',
  styleUrls: ['./company-layout.component.scss'],
})
export class CompanyLayoutComponent implements AfterViewInit {
  @ViewChild('footer', { static: false }) footer!: ElementRef;
  usreType: string;
  footerInitialized: boolean;
  constructor(private scrollService: CompanyService) {}
  ngAfterViewInit() {
    setTimeout(() => {
      if (this.footer) {
        this.footerInitialized = true;
      } else {
      }
    }, 0); // Immediate timeout to defer by one event cycle
  }
  ngAfterContentInit() {
    if (this.footer) {
      this.footerInitialized = true;
    } else {
    }
  }
  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (this.footerInitialized && this.footer?.nativeElement) {
      // Ensure footer.nativeElement exists
      const footerPosition =
        this.footer.nativeElement.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;

      this.scrollService.setFooterReached(footerPosition < windowHeight);
    }
  }
}
