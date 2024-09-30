import { Component, Injectable, OnInit } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { SpecialistService } from '../../Services/specialist.service';
export interface MyArticles {
  pending_count: number;
  published_count: number;
  totla_count: number;
  deleted_count: number;
  status: number;
  description: string;
  published_date: string;
  specialist: string;
  specialist_image: string;
  image: string;
  data: [{ id: number; title: string; topics: [{ id: number; name: string }] }];
}
@Component({
  selector: 'app-my-articles',
  templateUrl: './my-articles.component.html',
  styleUrls: ['./my-articles.component.scss'],
})
export class MyArticlesComponent implements OnInit {
  accessTranslation = availableRoutes.specialists;

  fields1 = {
    title: {
      label: 'Title',
      placeholder: 'enter_title',
      type: 'input',
      width: 'l',
      control: 'title',
    },
    sort: {
      label: 'Sort',
      type: 'select',
      options: [
        { id: 1, name: 'Ascending' },
        { id: 2, name: 'Descending' },
      ],
      width: 's',
      control: 'sort',
    },
    topics: {
      label: 'Topics',
      control: 'topics',
      type: 'select',
      options: [
        { id: 1, name: 'Topic 1' },
        { id: 2, name: 'Topic 2' },
      ],
    },
    status: {
      label: 'Status',
      control: 'status',
      type: 'select',
      options: [
        { id: 1, name: 'Pending' },
        { id: 2, name: 'Published' },
        { id: 3, name: 'Deleted' },
      ],
    },
  };

  articles?: MyArticles;
  meta = { current_page: 1, last_page: 1 };

  constructor(private articleService: SpecialistService) {}
  ngOnInit(): void {
    this.articleService.getMyArticles(this.meta.current_page).subscribe({
      next: (res) => {
        this.articles = res;
      },
      error: (error) => {
      },
    });
  }
}
