import { Component, Input, OnInit } from '@angular/core';
import { CompanySpecialistDetailsComponent } from 'src/app/modules/Company/company-specialist/company-specialist-details/company-specialist-details.component';
import { follower } from 'src/app/modules/Specialist/specialist-section/specialist-detail/specialist-detail.component';

@Component({
  selector: 'app-my-following',
  templateUrl: './my-following.component.html',
  styleUrls: ['./my-following.component.scss'],
})
export class MyFollowingComponent  {
  @Input('following') following: follower[];

}
