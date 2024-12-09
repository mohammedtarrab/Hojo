import { Component, Input, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { months } from '../../../shared/interfaces/months.constant';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'bar-char',
  templateUrl: './bar-char.component.html',
  styleUrls: ['./bar-char.component.scss'],
})
export class BarCharComponent implements OnInit {
  @Input() userMonths: any[];
  protected barChartOptions: ChartOptions<'bar'>;
  protected barChartData: ChartData<'bar'>;
  months = months;
  constructor(private translate: TranslateService) {}
  ngOnInit(): void {
    this.drawchart();
    this.translate.onLangChange.subscribe((res) => {
      this.drawchart();
    });
  }
  drawchart() {
    this.months = months.map((month) =>
      this.translate.instant('admin.' + month + '⽉')
    );
    this.barChartOptions = {
      responsive: true,
      // plugins: {
      //   tooltip: {
      //     enabled: false, // Disable tooltips
      //   },
      //   datalabels: {
      //     anchor: 'end', // Position the label at the end of the bar (on top)
      //     align: 'top',
      //     color: 'black',
      //     font: {
      //       weight: 'bold',
      //       size: 14,
      //     },
      //   },
      // },
      // interaction: {
      //   mode: 'nearest', // Defines the interaction mode
      //   intersect: false, // Hover interaction
      // },
      scales: {
        y: {
          max: 100,
          beginAtZero: true,
          grid: {
            display: true,
            drawTicks: true,
            // borderDash: [5, 5],
            // color: 'rgba(0, 0, 0, 0.3)',
          },
          ticks: {
            stepSize: 25, // Interval between ticks
          },
        },
        x: {
          max: 100,
          grid: {
            display: true,
            // borderDash: [5, 5], // Dashed grid lines
            color: 'rgba(0, 0, 0, 0.3)', // Color for grid lines
          },
          ticks: {
            display: true, // Ensure ticks are shown
          },
        },
      },
    };
    this.barChartData = {
      labels: this.months,
      datasets: [
        {
          label: this.translate.instant('admin.users'),
          data: this.userMonths,
          backgroundColor: '#1C2D5B',
          hoverBackgroundColor: '#24386ec2',

          // borderColor: 'black',
          // borderWidth: 1,
        },
      ],
    };
  }
}
