import { Component, Input, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import {
  articlesManagement,
  usersManagement,
} from '../../../shared/interfaces/dashboardStatistcs.interface';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'doughnut-char',
  templateUrl: './doughnut.component.html',
  styleUrls: ['./doughnut.component.scss'],
})
export class DoughnutComponent implements OnInit {
  @Input('users_management') users_management: usersManagement;
  @Input('articles_management') articles_management: articlesManagement;
  donutChartData: ChartData<'doughnut'>;
  donutChartOptions: ChartOptions<any>;
  donutChartDataArticle: ChartData<'doughnut'>;
  donutChartOptionsArticle: ChartOptions<any>;
  comapnyLabels: string;
  specialistLabels: string;
  constructor(private translate: TranslateService) {}
  ngOnInit() {
    this.drawChart();
    this.drawChartArticle();
    this.translate.onLangChange.subscribe((res) => {
      this.drawChart();
      this.drawChartArticle();
    });
  }
  drawChart() {
    const activeCompany = this.users_management.active_users.active_company;
    const activespecialist =
      this.users_management.active_users.active_specialist;
    this.comapnyLabels = this.translate.instant('admin.companies');
    this.specialistLabels = this.translate.instant('admin.specialist');
    this.donutChartData = {
      labels: [this.comapnyLabels, this.specialistLabels],
      datasets: [
        {
          label: this.translate.instant('admin.active'),
          data: [activeCompany, activespecialist],
          backgroundColor: ['#1C2D5B', '#498353'],
          hoverBackgroundColor: ['#1c2d5be0', '#65b680'],
          borderWidth: 0,

          // borderDash(ctx, options) {
          // },
        },
      ],
    };
    this.donutChartOptions = {
      responsive: true,
      cutout: 0,
      plugins: {
        legend: {
          position: 'top',
        },
        // this object to set label on the donut
        // datalabels: {
        //   display: true,
        //   color: 'white',
        //   font: {
        //     weight: 'bold',
        //   },
        //   formatter: (value: number, context: any) => {
        //     const labels = ['Company', 'Specialist'];
        //     return `${labels[context.dataIndex]}: ${value}`;
        //   },
        //   anchor: 'center',
        //   align: 'center', // Align the label at the center of the section
        //   rotation: (context: any) => {
        //     // Rotate the label based on the section index (to avoid overlap)
        //     return context.dataIndex === 0 ? 0 : 180;
        //   },
        // },
      },
    };
  }
  drawChartArticle() {
    const publishArticle = this.articles_management.published_articles;
    const pendingArticle = this.articles_management.pending_articles;
    const publishedLabel = this.translate.instant('admin.published');
    const pendingLabel = this.translate.instant('admin.pending');

    this.donutChartDataArticle = {
      labels: [publishedLabel, pendingLabel],
      datasets: [
        {
          label: this.translate.instant('admin.articles'),
          data: [publishArticle, pendingArticle],
          backgroundColor: ['#1C2D5B', '#FFA526'],
          hoverBackgroundColor: ['#1c2d5be0', '#ffa526b5'],
          borderWidth: 0,
        },
      ],
    };

    this.donutChartOptionsArticle = {
      responsive: true,
      cutout: 0,
      plugins: {
        legend: {
          position: 'top',
        },
        tooltip: {
          callbacks: {
            title: (tooltipItems) => {
              // Return the custom title for tooltip
              return this.translate.instant('admin.articles'); // Display "Articles" as the title
            },
            label: (tooltipItem) => {
              const label = tooltipItem.label; // "Published" or "Pending"
              const value = tooltipItem.raw; // The respective data value
              return `${label}: ${value}`; // Format as "Published: 40" or "Pending: 4"
            },
          },
        },
      },
    };
  }
}
