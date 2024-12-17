import { Location } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, EMPTY, Subject, switchMap, tap } from 'rxjs';
import { CanComponentDeactivate } from 'src/app/core/guards/CanDeactivate.guard';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';
import { SpecialistService } from 'src/app/modules/Specialist/Services/specialist.service';
import {
  follower,
  specialistDetail,
} from 'src/app/modules/Specialist/specialist-section/specialist-detail/specialist-detail.component';

export interface CompanyDetails {
  Status: any;
  area: any;
  bio: any;
  city: any;
  email: any;
  first_name: any;
  following: follower[];
  following_count: any;
  id: any;
  image: any;
  industry: any;
  last_name: any;
  mobile_number: any;
  number_of_employee: any;
  phone_number: any;
}
@Component({
  selector: 'app-company-specialist-details',
  templateUrl: './company-specialist-details.component.html',
  styleUrls: ['./company-specialist-details.component.scss'],
})
export class CompanySpecialistDetailsComponent
  implements CanComponentDeactivate, OnInit
{
  specialistDetail: specialistDetail | any;
  my_profile: boolean;
  private followSubject = new Subject<{ specialist: any }>();
  followers = false;
  following = false;
  followingData: follower[];
  otherDetails: any;
  companyDtails: CompanyDetails;
  data: any;
  specialistId: string | null;
  canDeactivate(): boolean {
    this.guestService.showFooterForce = true;
    return true;
  }
  constructor(
    private service: SpecialistService,
    public guestService: GuestService,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location
  ) {
    this.specialistId = this.route?.snapshot?.paramMap.get('id');
  }
  ngOnInit(): void {
    this.guestService.activeList = '';
    this.nextFollow();
    this.route.data.subscribe((data) => {
      this.data = data['source'];
      this.guestService.showFooterForce = false;
      if (this.data) {
        this.service.getCompanyProfile().subscribe((res) => {
          const { following, ...otherData } = res.data;
          this.companyDtails = res.data;
          this.specialistDetail = res.data;
          this.followingData = following;
          this.otherDetails = otherData;
          this.guestService.activeList = 'following';
        });
        return;
      } else {
        this.service.getSpecialistDetail(this.specialistId).subscribe((res) => {
          this.specialistDetail = res.data;
          this.my_profile = res.data.my_profile;
        });
      }
    });
  }

  leave() {
    if (this.data) {
      this.location.back();
      return;
    }
    if (this.guestService.activeList.length !== 0)
      this.guestService.activeList = '';
    else {
      // this.router.navigate(['company/all-specialists']);
      this.location.back();
    }
  }
  follow(specialist, follower?: boolean) {
    if (follower) specialist['tarrab'] = true;
    this.followSubject.next(specialist);
  }
  nextFollow() {
    this.followSubject
      .pipe(
        switchMap((specialist: any) => {
          const previousState = specialist.is_follow;
          specialist.is_follow = !specialist.is_follow;
          if (specialist.tarrab) {
            if (specialist.is_follow) this.specialistDetail.followers_count++;
            else this.specialistDetail.followers_count--;
          }
          if (this.my_profile || this.data) {
            // if (specialist.is_follow) this.specialistDetail.following_count++;
            this.specialistDetail.following_count--;
            this.specialistDetail.following =
              this.specialistDetail.following.filter(
                (user) => user.id !== specialist.id
              );
          }
          return this.service.follow(specialist.id).pipe(
            tap((res) => {
              if (specialist.tarrab) {
                this.specialistDetail.followers = res.followers;
              }
              // if (specialist.followingI) {
              //   this.specialistDetail.following = res.followings;
              // }
            }),
            catchError((error) => {
              this.specialistDetail.is_follow = previousState;
              return EMPTY;
            })
          );
        })
      )
      .subscribe();
  }
  get assignTitle(): string {
    // if (this.guestService.activeList.length === 0)
    //   return this.specialistDetail.name + 'details';
    if (this.guestService.activeList === 'followers') {
      return this.my_profile ? 'my-followers' : 'followers';
    }
    return this.my_profile ? 'my-following' : 'following';
  }
}
