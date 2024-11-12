import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../admin-service.service';
import {
  articlesManagement,
  dashboardStatistcs,
  overAll,
  usersManagement,
} from '../../shared/interfaces/dashboardStatistcs.interface';
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  dashboardStatistcs: dashboardStatistcs;
  overall: overAll;
  users_management: usersManagement;
  articles_management: articlesManagement;
  userMonths: number[] = [];
  public comapnyLabels: string;
  public specialistLabels: string;
  constructor(private service: AdminService) {}
  ngOnInit(): void {
    this.userMonths = [];
    this.service.dashboard().subscribe((res) => {
      this.dashboardStatistcs = res.data;
      console.log(this.dashboardStatistcs);
      this.users_management = res.data.users_management;
      const months = this.users_management.users_monthes;
      this.getMonths(months);
      this.overall = this.dashboardStatistcs.overall;
      this.articles_management = this.dashboardStatistcs.articles_management;
    });
  }
  getMonths(months) {
    for (const month in months) {
      if (typeof months[month] === 'number') { // Check if the value is a number
        this.userMonths.push(months[month]);
      } else {
        console.error(`Invalid value for month ${month}:`, months[month]);
      }
    }
}
}