import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CompanyService } from 'src/app/modules/Company/services/company-service.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { Location } from '@angular/common';
import { FormControl, UntypedFormControl } from '@angular/forms';
import { AdminService } from '../../../admin-service.service';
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
  time_to_close: any;
  status: any;
}
@Component({
  selector: 'app-admin-grant-details',
  templateUrl: './admin-grant-details.component.html',
  styleUrls: ['./admin-grant-details.component.scss'],
})
export class AdminGrantDetailsComponent implements OnInit {
  grantDetail: grantDetails;
  suggestedSpecialists: any[];
  suggestedArticles: any[];
  grantTypes: any[];
  grantTypeControl = new UntypedFormControl('');
  public grantStatus: { title: string; des: string };
  suggested_specialists_count: number;
  suggested_articles_count: number;
  grantId: any;
  htmlContent: string = '';
  sanitizedHtml: SafeHtml;
  grant_type: any = 0;
  isLoading: boolean = false;
  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private service: CompanyService,
    private adminService: AdminService,
    private sanitizer: DomSanitizer,
    private location: Location
  ) {}
  ngOnInit(): void {
    this.grantId = this.route.snapshot.paramMap.get('id');
    this.grantDetails();
  }
  leave() {
    this.location.back();
  }
  getGrantType() {
    if (this.grantTypes) return;
    this.isLoading = true;
    this.service.getGrantType().subscribe((res) => {
      this.grantTypes = res.data;
      this.isLoading = false;
    });
  }
  selectType() {
    const previousType = this.grantDetail.grant_type || '';
    this.isLoading = true;
    this.adminService
      .assignTypeToGrant(this.grantTypeControl.value, this.grantId)
      .subscribe({
        next: (res) => {
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
          this.grantTypeControl.setValue(previousType);
        },
      });
  }
  articleDetails(id) {
    this.router.navigate(['company/article-details', id]);
  }
  specialistDetails(id) {
    this.router.navigate(['company/specialist-details', id]);
  }
  grantDetails() {
    const id = this.route.snapshot.paramMap.get('id');
    this.service.getGrantDetailsAdmin(id).subscribe((res) => {
      this.grantDetail = res.data;
      this.htmlContent = this.grantDetail.details;
      this.sanitizeHtml();
      console.log(res.data.status);
      this.handleStatus(res.data.status);
      if (res.data.grant_type === '-') this.grant_type = 0;
      else this.grant_type = res.data.grant_type;
      this.suggestedSpecialists = res.suggested_specialists;
      this.suggestedArticles = res.suggested_articles;
      this.suggested_specialists_count = res.suggested_specialists_count;
      this.suggested_articles_count = res.suggested_articles_count;
    });
  }
  sanitizeHtml() {
    this.sanitizedHtml = this.sanitizer.bypassSecurityTrustHtml(
      this.htmlContent
    );
  }
  statusClass(status: number): string {
    switch (status) {
      case 0:
        return 'pending';
      case 1:
        return 'active';
      default:
        return '';
    }
  }
  handleStatus(status: number): void {
    switch (status) {
      case 0:
        this.grantStatus = {
          title: 'pending-grant',
          des: 'grant-pending',
        };
        break;
      case 1:
        this.grantStatus = {
          title: 'active-grant',
          des: 'grant-activated',
        };
        break;
      default:
        this.grantStatus = {
          title: '',
          des: '',
        };
    }
  }
}
