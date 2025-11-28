import { Component } from '@angular/core';
import { SpecialistService } from 'src/app/modules/Specialist/Services/specialist.service';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Location } from '@angular/common';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DialogService } from 'src/app/shared/services/dialog.service';
import { RejectComponent } from '../../../shared/dialogs/reject/reject.component';
import { AccepteComponent } from '../../../shared/dialogs/accepte/accepte.component';
import { userDetail } from '../../Companies-Module/company-details/company-details.component';

@Component({
  selector: 'app-admin-specialist-details',
  templateUrl: './admin-specialist-details.component.html',
  styleUrls: ['./admin-specialist-details.component.scss'],
})
export class AdminSpecialistDetailsComponent {
  my_profile: boolean;
  userDetail: userDetail;
  experience: any[];
  followers: any[];
  specialistId: string | null;
  admin = availableRoutes.admin;
  showFollowing: boolean = false;
  constructor(
    private service: SpecialistService,
    public guestService: GuestService,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location,
    private dialog: DialogService
  ) {
    // this.specialistId = this.route.snapshot.paramMap.get('id');
    this.route.params.subscribe((params) => {
      this.service.getUserDetail(params['id']).subscribe((res) => {
        this.userDetail = res.data;
        this.my_profile = res.data.my_profile;
      });
    });
  }
  ngOnInit(): void {}
  leave() {
    if (this.guestService.activeList.length !== 0) {
      this.guestService.activeList = '';
      return;
    }
    this.location.back();
  }
  get assignTitle(): string {
    return this.userDetail.name + ' Details';
  }
  header(): string {
    if (this.guestService.activeList === '') return 'specialist-details';
    else if (this.guestService.activeList === 'following') return 'following';
    return 'followers';
  }
  accept() {
    this.dialog
      .openDialog(AccepteComponent, {
        size: 'm',
        data: {
          email: 'specialist',
          name: this.userDetail.name,
          id: this.userDetail.id,
        },
      })
      .subscribe((res) => {
        if (res) {
          this.userDetail.status = 1;
        }
      });
  }
  reject() {
    this.dialog
      .openDialog(RejectComponent, {
        size: 'm',
        data: {
          email: 'specialist',
          name: this.userDetail.name,
          id: this.userDetail?.id,
        },
      })
      .subscribe((res) => {
        if (res) {
          this.router.navigate(['dashboard/specialists'])
        }
      });
  }
}
