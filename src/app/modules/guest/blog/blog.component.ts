import { Component, OnInit, ViewEncapsulation, inject } from '@angular/core';
import {
  FormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
} from '@angular/forms';
import { Articles } from '../../auth/interfaces/auth.interface';
import { AuthService } from '../../auth/services/auth.service';
import { InjectionToken } from '@angular/core';
import { SpecialistService } from '../../Specialist/Services/specialist.service';
import { order } from 'src/app/shared/constant/filter.constant';
import { MyArticleService } from '../../Specialist/My Articles/my-articles.service';
import { ActivatedRoute } from '@angular/router';

// export const BLOG_DATA = new InjectionToken<any>('blogData');
@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss'],
})
export class BlogComponent implements OnInit {
  blogFliterGroup: UntypedFormGroup;
  fields1: any;
  path: string;
  // blogData = inject(BLOG_DATA);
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
    private route: ActivatedRoute,
    private specialistSer: SpecialistService
  ) {}
  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.user_type = data['user_type'] || 'guest';
      this.path = data['path'] || '';
      this.buildFormGroup();

      this.getArticles();
    });
  }
  // Dummy topics for dropdown, you can fetch these dynamically
  buildFormGroup() {
    if (this.user_type && this.user_type !== 'guest') {
      console.log('hhhhhh');
      this.blogFliterGroup = this.fb.group({
        topic: [''],
        specialist: [''],
        order: [''],
        title: [''],
      });
    } else {
      this.blogFliterGroup = this.fb.group({
        topic: [''],
        title: [''],
      });
    }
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
      console.log(res);
      this.articles = res.data;
      this.paginationConfig = res.meta;
    });
  }
  onSearch() {
    console.log(this.blogFliterGroup.value);
    this.getArticles();
  }
  applyChanges(page: any) {
    this.paginationConfig.current_page = page; // Update the current page
    this.getArticles(); // Fetch the gran
  }
}
