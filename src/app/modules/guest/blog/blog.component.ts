import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  UntypedFormControl,
  UntypedFormGroup,
} from '@angular/forms';
import { Articles } from '../../auth/interfaces/auth.interface';
import { AuthService } from '../../auth/services/auth.service';
import { SpecialistService } from '../../Specialist/Services/specialist.service';
import { order } from 'src/app/shared/constant/filter.constant';
import { ActivatedRoute } from '@angular/router';
import { MatSelect } from '@angular/material/select';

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
  buildFormGroup() {
    if (this.user_type && this.user_type !== 'guest') {
      this.blogFliterGroup = this.fb.group({
        topic: [''],
        specialist: [''],
        order: [''],
        title: [''],
        author: [''],
      });
    } else {
      this.blogFliterGroup = this.fb.group({
        topic: [''],
        title: [''],
        author: [''],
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
    console.log(this.specialists);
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
  reset() {
    if (this.blogFliterGroup && this.blogFliterGroup['controls'])
      for (const key in this.blogFliterGroup['controls']) {
        this.blogFliterGroup['controls'][key].setValue('');
      }
    this.paginationConfig.current_page = 1;
    this.getArticles();
  }
  onSearch() {
    this.paginationConfig.current_page = 1;
    this.getArticles();
  }
  applyChanges(page: any) {
    this.paginationConfig.current_page = page;
    this.getArticles();
  }
  closeDropdown(event, selectDropdown: MatSelect) {
    event.preventDefault();
    selectDropdown.close();
    this.onSearch();
    // if (
    //   control.value === null ||
    //   control.value === undefined ||
    //   control.value.toString() === 0 ||
    //   !control.value
    // ) {
    //   return;
    // }

    // if (selectDropdown.panelOpen) {
    // } else {
    // }
  }
  getControl(control): UntypedFormControl {
    return this.blogFliterGroup.get(control) as UntypedFormControl;
  }
}
