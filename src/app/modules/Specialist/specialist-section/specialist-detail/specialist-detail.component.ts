import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { SpecialistService } from '../../Services/specialist.service';
import { catchError, EMPTY, Subject, switchMap, tap } from 'rxjs';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CanComponentDeactivate } from 'src/app/core/guards/CanDeactivate.guard';
import { Location } from '@angular/common';
export interface specialistDetail {
  address: string;
  articles: any[];
  bio: string;
  email: string;
  articles_count: any;
  experience: experience[];
  followers?: follower[];
  followers_count: any;
  following: follower[];
  following_count: any;
  is_follow: boolean;
  my_profile: boolean;
  id: any;
  image?: string;
  name: string;
}
export interface experience {
  description: string;
  grant_type: string;
  id: number;
}
export interface follower {
  id: number;
  name: string;
  bio: string;
  image: string;
  is_follow?: boolean;
  is_specialist?: boolean;
  is_me: boolean;
}
@Component({
  selector: 'app-specialist-detail',
  templateUrl: './specialist-detail.component.html',
  styleUrls: ['./specialist-detail.component.scss'],
})
export class SpecialistDetailComponent
  implements CanComponentDeactivate, OnInit
{
  my_profile: boolean;
  specialistDetail: specialistDetail;
  private followSubject = new Subject<{ specialist: any }>();
  followers = false;
  following = false;
  specialistId: string | null;
  constructor(
    private service: SpecialistService,
    public guestService: GuestService,
    private router: Router,
    private route: ActivatedRoute,
    private location: Location
  ) {
    // this.specialistId = this.route.snapshot.paramMap.get('id');
    this.route.params.subscribe((params) => {
      this.service.getSpecialistDetail(params['id']).subscribe((res) => {
        this.specialistDetail = res.data;
        this.my_profile = res.data.my_profile;
      });
    });
  }
  ngOnInit(): void {
    this.guestService.activeList = '';
    this.guestService.showFooter.next(false);
    this.guestService.showFooterForce = false;
    this.nextFollow();
  }
  leave() {
    if (this.guestService.activeList.length !== 0)
      this.guestService.activeList = '';
    else {
      this.guestService.showFooterForce = true;
      this.location.back();
      // this.router.navigate(['specialist/all-specialists']);
    }
  }
  follow(specialist, follower?: boolean, i?) {
    if (follower) specialist['tarrab'] = true;
    this.followSubject.next(specialist);
  }
  nextFollow() {
    this.followSubject
      .pipe(
        switchMap((specialist: any) => {
          const previousState = this.specialistDetail.is_follow;
          specialist.is_follow = !specialist.is_follow;
          if (specialist.tarrab) {
            if (specialist.is_follow) this.specialistDetail.followers_count++;
            else this.specialistDetail.followers_count--;
          }
          if (this.my_profile && specialist['followingI']) {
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
              // if (this.my_profile) {
              // this.specialistDetail.following = res.followings;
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
  canDeactivate(): boolean {
    this.guestService.showFooter.next(true);
    return true;
  }
  get assignTitle(): string {
    // if (this.guestService.activeList.length === 0)
    //   return this.specialistDetail.name + 'details';
    if (this.guestService.activeList === 'followers') {
      return this.my_profile ? 'my-followers' : 'followers';
    }
    // guestService.activeList.length === 0
    //   ? specialistDetail.name + ' Details'
    //   : guestService.activeList === 'followers'
    //   ? 'My Followers '
    //   : 'My Following ';
    return this.my_profile ? 'my-following' : 'following';
  }
}
