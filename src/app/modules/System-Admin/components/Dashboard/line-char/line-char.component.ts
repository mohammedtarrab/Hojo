import {
  AfterViewInit,
  Component,
  ElementRef,
  Input,
  OnInit,
  ViewChild,
} from '@angular/core';
import { Chart } from 'chart.js';
import { articlesManagement } from '../../../shared/interfaces/dashboardStatistcs.interface';
import { TranslateService } from '@ngx-translate/core';
import { months } from '../../../shared/interfaces/months.constant';

@Component({
  selector: 'line-char',
  templateUrl: './line-char.component.html',
  styleUrls: ['./line-char.component.scss'],
})
export class LineCharComponent implements AfterViewInit, OnInit {
  @ViewChild('articleCtx', { static: true }) articleCtx: ElementRef;
  @Input('articlesManagement') articles_management: articlesManagement;
  articleChart: Chart;
  months = months;
  articlesMonthes: number[] = [];
  constructor(private translate: TranslateService) {}
  ngOnInit(): void {
    // this.articleChart.destroy();
    this.getMonths();
    // this.drawCharts();
  }
  ngAfterViewInit() {
    setTimeout(() => {
      console.log(this.articleCtx); // Should now be defined
      if (this.articleCtx) {
        this.drawCharts();
      } else {
        console.error('articleCtx is still undefined');
      }
    }, 0);
  }

  getMonths() {
    const months = this.articles_management.articles_monthes;
    for (const key in months) {
      this.articlesMonthes.push(months[key]);
    }
  }
  drawCharts() {
    const months = this.months.map((month) =>
      this.translate.instant('admin.' + month + '⽉')
    );
    /**
     * Overtime Chart
     */
    this.articleChart = new Chart(this.articleCtx.nativeElement, {
      options: {
        responsive: true,
        scales: {
          y: {
            display: true,
            beginAtZero: true,
            grid: {
              display: true,
              drawTicks: true,
            },
            suggestedMin: 0,
            suggestedMax: 100,
            ticks: {
              stepSize: 25, 
            },
          },
          x: {
            display: true,
            grid: {
              display: true,
              drawTicks: true,
            },
          },
        },
      },
      data: {
        labels: months,
        datasets: [
          {
            type: 'line',
            label: this.translate.instant('admin.article'),
            data: this.articlesMonthes,
            backgroundColor: '#1c2d5b',
            borderColor: '#1c2d5d',
            pointBackgroundColor:'#FFFFFF',
            pointBorderColor:'#1c2d5d',
            pointHoverBorderColor:'#1c2d5b',
            pointBorderWidth:2,
            borderWidth: 2,
            fill: true,
            tension: 0.3,
          },
        ],
      },
    });
  }
}
