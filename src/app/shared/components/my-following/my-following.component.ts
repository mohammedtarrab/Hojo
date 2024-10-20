import { Component, OnInit } from '@angular/core';
import { CompanySpecialistDetailsComponent } from 'src/app/modules/Company/company-specialist/company-specialist-details/company-specialist-details.component';

@Component({
  selector: 'app-my-following',
  templateUrl: './my-following.component.html',
  styleUrls: ['./my-following.component.scss'],
})
export class MyFollowingComponent implements OnInit {
  userType: string;
  ngOnInit(): void {
    
  }
}
