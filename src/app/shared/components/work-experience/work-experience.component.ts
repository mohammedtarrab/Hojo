import { Component, Input } from '@angular/core';

export interface workExperience {
  id: any;
  description:any;
  grant_type:any;
}
@Component({
  selector: 'app-work-experience',
  templateUrl: './work-experience.component.html',
  styleUrls: ['./work-experience.component.scss'],
})
export class WorkExperienceComponent {
  @Input('workExperience') workExperience: workExperience[];
}
