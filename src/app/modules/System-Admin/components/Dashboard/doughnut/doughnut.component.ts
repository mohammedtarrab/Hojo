import { Component, Input, OnInit } from '@angular/core';
import { ChartData, ChartOptions } from 'chart.js';
import { usersManagement } from '../../../shared/interfaces/dashboardStatistcs.interface';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'doughnut-char',
  templateUrl: './doughnut.component.html',
  styleUrls: ['./doughnut.component.scss'],
})
export class DoughnutComponent implements OnInit {
  @Input() users_management: usersManagement;
  donutChartData: ChartData<'doughnut'>;
  donutChartOptions: ChartOptions<any>;
  comapnyLabels: string;
  specialistLabels: string;
  constructor(private translate: TranslateService) {}
  ngOnInit() {
    this.drawChart();
  }
  drawChart() {
    console.log(this.users_management);
    const activeCompany = this.users_management.active_users.active_company;
    const activespecialist =
      this.users_management.active_users.active_specialist;
    this.comapnyLabels = this.translate.instant('admin.companies');
    this.specialistLabels = this.translate.instant('admin.specialist');
    this.donutChartData = {
      labels: [this.comapnyLabels, this.specialistLabels],
      datasets: [
        {
          data: [activeCompany, activespecialist],
          backgroundColor: ['#1C2D5B', '#498353'],
          hoverBackgroundColor: ['#294592', '#75b680'],
          borderWidth: 1,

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
}
