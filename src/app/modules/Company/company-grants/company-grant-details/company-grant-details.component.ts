import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CompanyService } from '../../services/company-service.service';
export interface grantDetails {
  id: any;
  sub_id: any;
  title: any;
  grant_type: any;
  dead_line: any;
  acceptance_start_date: any;
  acceptance_end_date: any;
  acceptance_start_time: any;
  acceptance_end_time: any;
  location: any;
  employee_number: any;
  rate: any;
  max_limit: any;
  use_purpose: any;
  details: any;
  application_guidelines: any;
  application_form: any;
  outline_of_grant: any;
  file_data: any;
}
@Component({
  selector: 'app-company-grant-details',
  templateUrl: './company-grant-details.component.html',
  styleUrls: ['./company-grant-details.component.scss'],
})
export class CompanyGrantDetailsComponent implements OnInit {
  grantDetail: grantDetails;
  suggestedSpecialists: any[];
  suggestedArticles: any[];
  suggested_specialists_count: number;
  suggested_articles_count: number;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: CompanyService
  ) {}
  ngOnInit(): void {
    this.grantDetails();
  }
  leave() {
    this.router.navigate(['specialist/all-specialist']);
  }
  articleDetails(id) {
    this.router.navigate(['company/article/details', id]);
  }
  specialistDetails(id) {
    this.router.navigate(['company/specialist/details', id]);
  }
  grantDetails() {
    const id = this.route.snapshot.paramMap.get('id');
    this.service.getGrantDetails(id).subscribe((res) => {
      console.log('res');
      this.grantDetail = res.data;
      this.suggestedSpecialists = res.suggested_specialists;
      this.suggestedArticles = res.suggested_articles;
      this.suggested_specialists_count = res.suggested_specialists_count;
      this.suggested_articles_count = res.suggested_articles_count;
    });
  }
}
