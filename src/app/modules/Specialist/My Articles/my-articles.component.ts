import { Component, Injectable, OnInit } from '@angular/core';
import { SpecialistService } from '../Services/specialist.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MyArticleService } from './my-articles.service';
import { order } from 'src/app/shared/constant/filter.constant';
export interface MyArticles {
  pending_count: number;
  published_count: number;
  total_count: number; // Fixed the typo
  deleted_count: number;
  status: number;
  description: string;
  published_date: string;
  specialist: string;
  specialist_image: string;
  image: string;
  meta: { last_page: any; current_page: any };
  data: Array<{
    id: number;
    title: string;
    topics: Array<{ id: number; name: string }>;
  }>;
}

@Component({
  selector: 'app-my-articles',
  templateUrl: './my-articles.component.html',
  styleUrls: ['./my-articles.component.scss'],
})
export class MyArticlesComponent implements OnInit {
  accessTranslation = 'user';
  paginationConfig = { last_page: 1, current_page: 1 };
  noData = false;
  filterData: any = null;

  fields1 = {
    title: {
      label: 'title',
      placeholder: 'enter_title',
      type: 'input',
      width: 'xl',
      control: 'title',
    },
    sort: {
      label: 'order',
      type: 'select',
      options: order,
      width: 's',
      control: 'order',
    },
    topics: {
      label: 'topic',
      control: 'topic',
      width: 's',
      type: 'selector',
      data: [],
      callApiFunction: () => this.articleService.getTopics(),
    },
    status: {
      label: 'status',
      control: 'status',
      type: 'select',
      options: [
        { id: 1, name: 'pending' },
        { id: 2, name: 'published' },
        { id: 3, name: 'deleted' },
      ],
    },
  };
  articles?: MyArticles;
  deleted_count: any;
  pending_count: any;
  published_count: any;
  total_count: any;
  articlesList: {
    id: number;
    title: string;
    topics: Array<{ id: number; name: string }>;
  }[];

  constructor(
    private articleService: MyArticleService,
    private specialistService: SpecialistService,
    private router: Router,
    private route: ActivatedRoute
  ) {}
  ngOnInit(): void {
    // window.history.replaceState({}, '', '/my-articles');
    this.getMyarticles();
  }
  getMyarticles(filterData?) {
    this.specialistService
      .getMyArticles(this.paginationConfig.current_page, filterData)
      .subscribe({
        next: (res: MyArticles) => {
          this.paginationConfig = res?.meta;
          this.articles = res;
          this.deleted_count = res.deleted_count;
          this.pending_count = res.pending_count;
          this.published_count = res.published_count;
          this.total_count = res.total_count;
          this.articles.data = res.data || []; // Ensure
          if (res.data.length === 0) this.noData = true;
          else this.noData = false;
        },
        error: (error) => {},
      });
  }
  addArticle() {
    this.router.navigate(['specialist/add-article']);
  }
  updatePage(event) {
    this.paginationConfig.current_page = event;
    this.getMyarticles();
  }
  updateFilter(event) {
    this.filterData = event;
    this.paginationConfig.current_page = 1;
    this.getMyarticles(this.filterData);
  }
}
