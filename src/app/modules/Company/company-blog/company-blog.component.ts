import { Component, inject, InjectionToken, OnInit } from '@angular/core';
import { SpecialistService } from '../../Specialist/Services/specialist.service';
import { AuthService } from '../../auth/services/auth.service';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';
import { Articles } from '../../auth/interfaces/auth.interface';
import { order } from 'src/app/shared/constant/filter.constant';
import { MatSelect } from '@angular/material/select';

@Component({
  selector: 'app-company-blog',
  templateUrl: './company-blog.component.html',
  styleUrls: ['./company-blog.component.scss'],
})
export class CompanyBlogComponent implements OnInit {
  blogFliterGroup: UntypedFormGroup;
  fields1: any;
  path: string;
  user_type: string;
  paginationConfig = { current_page: 1, last_page: 1 };
  isLoading = false;
  isLoader = false;
  articles: Articles[];
  specialists: { id: any; name: string }[];
  fitler;
  orders = order;
  topics: any;
  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private specialistSer: SpecialistService
  ) {
    this.buildFormGroup();
  }
  ngOnInit(): void {
    this.getArticles();
  }
  // Dummy topics for dropdown, you can fetch these dynamically
  buildFormGroup() {
    this.blogFliterGroup = this.fb.group({
      topic: [''],
      specialist: [''],
      order: [''],
      title: [''],
      author: [''],
    });
  }
  getData(event) {
    if (this.topics) return;
    this.isLoading = true;
    this.auth.getTopcis().subscribe({
      next: (res) => {
        this.isLoading = false;
        this.topics = res.data;
      },
      error: (error) => {
        this.isLoading = false;
      },
    });
  }
  getspecilaist() {
    if (this.specialists) return;
    this.isLoader = true;
    this.specialistSer.getSpecialists().subscribe((res) => {
      this.isLoader = false;
      this.specialists = res.data;
    });
  }
  getArticles() {
    const params = {
      ...this.blogFliterGroup.value,
      page: this.paginationConfig.current_page,
    };
    this.auth.getArticles(params).subscribe((res: any) => {
      this.articles = res.data;
      this.paginationConfig = res.meta;
    });
  }
  onSearch() {
    this.paginationConfig.current_page = 1;
    this.getArticles();
  }
  reset() {
    if (this.blogFliterGroup && this.blogFliterGroup['controls'])
      for (const key in this.blogFliterGroup['controls']) {
        this.blogFliterGroup['controls'][key].setValue('');
      }
    this.paginationConfig.current_page = 1;
    this.getArticles();
  }
  applyChanges(page: any) {
    this.paginationConfig.current_page = page; // Update the current page
    this.getArticles(); // Fetch the gran
  }
  closeDropdown(event: Event, selectDropdown: MatSelect) {
    event.preventDefault();
    selectDropdown.close();
    this.onSearch();
  }
}
