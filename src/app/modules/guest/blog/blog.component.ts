import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
} from '@angular/forms';
import { Articles } from '../../auth/interfaces/auth.interface';
import { AuthService } from '../../auth/services/auth.service';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss'],
})
export class BlogComponent implements OnInit {
  blogFliterGroup: UntypedFormGroup;
  paginationConfig = { current_page: 1, last_page: 1 };
  isLoading = false;
  articles: Articles[];
  fitler;
  constructor(private fb: FormBuilder, private auth: AuthService) {}
  ngOnInit(): void {
    this.buildFormGroup();
    this.getArticles();
  }
  // Dummy topics for dropdown, you can fetch these dynamically
  topics: any;
  buildFormGroup() {
    this.blogFliterGroup = this.fb.group({
      topic: [''],
      title: [''],
    });
  }
  getData(event) {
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
    this.getArticles();
  }
}
