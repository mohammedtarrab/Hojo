import { Component, Input, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';
export interface Specialist {
  image: string;
  name: string;
  bio: string;
  address: string;
  id: number;
}
@Component({
  selector: 'app-specialists-list',
  templateUrl: './specialists-list.component.html',
  styleUrls: ['./specialists-list.component.scss'],
})
export class SpecialistsListComponent implements OnInit {
  @Input('specialists') specialists: Specialist[];
  @Input('accessTranslation') accessTranslation: string;
  @Input('meta') meta: string;
  @Input('role') role: string;

  constructor(private router: Router, private guest: GuestService) {}
  ngOnInit(): void {}
  defaultImage(event) {
    event.target.src = '../../../../assets/image/back.png';
  }
  specialistsDetail(id) {
    console.log(this.role);
    if (this.role === 'guest') return;
    else if (this.role === 'company') {
      this.router.navigate(['company/specialist-details', id]);
    } else {
      this.guest.showFooter.next(false);
      this.guest.showFooterForce = false;
      this.router.navigate(['specialist/specialist-details', id]);
    }
  }
}
