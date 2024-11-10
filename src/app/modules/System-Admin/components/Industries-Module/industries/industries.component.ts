import { Component, OnInit } from '@angular/core';
import { AdminService } from '../../../admin-service.service';

@Component({
  selector: 'app-industries',
  templateUrl: './industries.component.html',
  styleUrls: ['./industries.component.scss'],
})
export class IndustriesComponent implements OnInit {
  tags: { name: string }[];
  industry_count:number
  constructor(private service: AdminService) {}
  ngOnInit(): void {
    this.service.getIndustries().subscribe((res) => {
      this.tags = res.data;
      this.industry_count = res.industry_count
    });
  }
  get hasTags(): boolean {
    return !!(this.tags && this.tags.length > 0);
  }
}
