import {
  Component,
  ViewChild,
  ElementRef,
  OnInit,
  AfterViewInit,
  OnDestroy,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter, fromEvent, Subscription } from 'rxjs';
import { CompanyService } from './services/company-service.service';

@Component({
  selector: 'app-company-layout',
  templateUrl: './company-layout.component.html',
  styleUrls: ['./company-layout.component.scss'],
})
export class CompanyLayoutComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  @ViewChild('footer', { static: false }) footer!: ElementRef;
  scrollSubscription: Subscription | null = null;
  usreType: string;
  footerInitialized: boolean;

  constructor(private scrollService: CompanyService, private router: Router) {
  }
  ngOnInit(): void {
    this.handleRoute(this.router.url);
    // this.auth.user.subscribe((user) => {
    //   this.usreType = user.user_type.lo;
    // });
    // @HosetListener
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.handleRoute(this.router.url);
      });
  }
  ngAfterViewInit() {
    setTimeout(() => {
      this.footerInitialized = !!this.footer;
    }, 0);
  }
  ngAfterContentInit() {
    if (this.footer) {
      this.footerInitialized = true;
    } else {
    }
  }
  private addScrollListener() {
    if (!this.scrollSubscription) {
      this.scrollSubscription = fromEvent(window, 'scroll').subscribe(() =>
        this.onWindowScroll()
      );
    }
  }

  private removeScrollListener() {
    if (this.scrollSubscription) {
      this.scrollSubscription.unsubscribe();
      this.scrollSubscription = null;
    }
  }

  private onWindowScroll() {
    if (this.footerInitialized && this.footer?.nativeElement) {
      const footerPosition =
        this.footer.nativeElement.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      this.scrollService.setFooterReached(footerPosition < windowHeight);
    }
  }
  private handleRoute(url: string): void {
    const isArticleDetailsRoute =
      url.includes('article-details') || url.includes('articles/');
    if (isArticleDetailsRoute) {
      this.addScrollListener();
    } else {
      this.removeScrollListener();
    }
  }

  ngOnDestroy() {
    this.removeScrollListener();
  }
}

// @HostListener('window:scroll', [])
// onWindowScroll() {
//   if (this.footerInitialized && this.footer?.nativeElement) {
//     // Ensure footer.nativeElement exists
//     const footerPosition =
//       this.footer.nativeElement.getBoundingClientRect().top;
//     const windowHeight = window.innerHeight;

//     this.scrollService.setFooterReached(footerPosition < windowHeight);
//   }
// }
