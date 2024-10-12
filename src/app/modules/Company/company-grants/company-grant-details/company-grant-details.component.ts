import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-company-grant-details',
  templateUrl: './company-grant-details.component.html',
  styleUrls: ['./company-grant-details.component.scss'],
})
export class CompanyGrantDetailsComponent implements OnInit {
  specialists: any[];
  articles: any[];
  constructor(private router: Router) {}
  ngOnInit(): void {}
  leave() {
    this.router.navigate(['specialist/all-specialist']);
  }
  articleDetails(id) {
    this.router.navigate(['company/article/details', id]);
  }
  specialistDetails(id) {
    this.router.navigate(['company/specialist/details', id]);
  }
}
