import {
  Component,
  ViewChild,
  ElementRef,
  HostListener,
  OnInit,
  AfterViewInit,
} from '@angular/core';
import { GuestService } from '../guest/services/guest-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth/services/auth.service';
import { SpecialistService } from './Services/specialist.service';
// import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-specialist-layout',
  templateUrl: './specialist-layout.component.html',
  styleUrls: ['./specialist-layout.component.scss'],
})
export class SpecialistLayoutComponent implements OnInit, AfterViewInit {
  @ViewChild('footer', { static: false }) footer!: ElementRef;
  usreType: string;
  footerInitialized: boolean;
  constructor(private scrollService: SpecialistService) {}
  ngOnInit(): void {
    // this.auth.user.subscribe((user) => {
    //   this.usreType = user.user_type.lo;
    // });
  }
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
// columnDefs:ColDef[] = [
//   { field: 'make' },
//   { field: 'model' },
//   { field: 'price' }
// ];

// rowData = [
//   { make: 'Toyota', model: 'Celica', price: 35000 },
//   { make: 'Ford', model: 'Mondeo', price: 32000 },
//   { make: 'Porsche', model: 'Boxster', price: 72000 }
// ];

// defaultColDef = {
//   sortable: true,
//   filter: true
// };
