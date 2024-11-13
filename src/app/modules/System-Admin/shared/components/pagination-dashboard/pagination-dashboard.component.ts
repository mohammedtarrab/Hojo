import {
  Input,
  Component,
  OnChanges,
  SimpleChanges,
  Output,
  EventEmitter,
  OnInit,
} from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
export interface PaginationConfig {
  current_page: number;
  from: number;
  last_page: number;
  per_page: number;
  to: number;
  total: number;
}
@Component({
  selector: 'app-pagination-dashboard',
  templateUrl: './pagination-dashboard.component.html',
  styleUrls: ['./pagination-dashboard.component.scss'],
})
export class PaginationDashboardComponent implements OnChanges, OnInit {
  @Input('paginationConfig') paginationConfig: any;
  @Input('count') count: number;
  @Input('module') module: string;

  @Output('newData') newData = new EventEmitter();

  cutEnd = 3;

  cutStart = 0;

  pages: number[];

  pageControl: FormControl<number>;

  currentPage = 1;

  rowData: any[] = [];

  timeout: any;
  latestPages: any;

  get arr(): any[] {
    const arr: any = [];
    for (let i = 1; i <= this.paginationConfig?.last_page; i++) {
      arr.push(i);
    }
    this.latestPages = arr.slice(arr.length - 3, arr.length);
    this.pages = arr.slice(this.cutStart, this.cutEnd);
    this.pages = this.pages.filter((v) => {
      return (
        !this.latestPages.includes(v) && v !== this.paginationConfig.last_page
      );
    });
    return this.pages;
  }

  constructor() {}

  ngOnInit(): void {
    this.paginationConfig.current_page = +this.paginationConfig.current_page;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['count']) {
      this.count = changes['count'].currentValue;
    }
    const change = changes['paginationConfig'] || {};
    if (change) {
      this.paginationConfig.current_page;
      this.currentPage = this.paginationConfig.current_page;
      this.determineRange(this.paginationConfig.current_page);
    }
    if (
      changes['paginationConfig'] &&
      changes['paginationConfig'].previousValue
    ) {
      // if (changes['paginationConfig'].currentValue.reset) {
      //   this.paginationConfig.current_page = 1;
      //   this.currentPage = this.paginationConfig.current_page;
      // }
    }
  }

  goToPrevPage() {
    if (this.currentPage == 1) return;
    this.cutStart -= 1;
    this.cutEnd -= 1;
    this.currentPage--;
    this.goToPage(this.currentPage);
  }

  goToNextPage() {
    if (+this.currentPage >= +this.paginationConfig?.last_page) return;
    this.cutEnd += 1;
    this.cutStart += 1;
    this.currentPage++;
    this.goToPage(this.currentPage);
  }

  checkPage(pageNumber: number) {
    if (
      pageNumber &&
      pageNumber > 0 &&
      pageNumber <= +this.paginationConfig?.last_page &&
      pageNumber !== this.paginationConfig?.current_page
    ) {
      this.timeout = setTimeout(() => {
        this.newData.emit(pageNumber);
      }, 800);
    }
  }

  fillData(res: any, pageNumber: number) {
    this.paginationConfig = {
      ...this.paginationConfig,
      ...res.meta,
      formValue: this.paginationConfig?.formValue,
    };
    this.rowData = res.data ? res.data : [];
  }
  goToPage(page: number) {
    window.scroll({
      top: 0,
      behavior: 'smooth',
    });
    this.determineRange(page);
    this.currentPage = page;
    this.newData.emit(page);
  }

  determineStart(page: number) {
    this.cutStart = Math.ceil(page / 3) * 3 - 3;
  }

  determineEnd(page: number) {
    this.cutEnd = Math.ceil(page / 3) * 3;
  }

  determineRange(page: number) {
    this.determineStart(page);
    this.determineEnd(page);
  }
}
