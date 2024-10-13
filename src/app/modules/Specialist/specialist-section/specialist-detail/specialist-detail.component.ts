import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { SpecialistService } from '../../Services/specialist.service';
import { catchError, EMPTY, Subject, switchMap, tap } from 'rxjs';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CanComponentDeactivate } from 'src/app/core/guards/CanDeactivate.guard';
export interface specialistDetail {
  address: string;
  articles: any[];
  articles_count: any;
  bio: string;
  email: string;
  experience: experience[];
  followers: follower[];
  followers_count: any;
  following: follower[];
  following_count: any;
  is_follow: boolean;
  id: any;
  image: string;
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
}
@Component({
  selector: 'app-specialist-detail',
  templateUrl: './specialist-detail.component.html',
  styleUrls: ['./specialist-detail.component.scss'],
})
export class SpecialistDetailComponent
  implements CanComponentDeactivate, OnInit
{
  activeList = '';
  specialistDetail: specialistDetail;
  private followSubject = new Subject<{ specialist:any}>();
  followers = false;
  following = false;
  specialistId: string | null;
  constructor(
    private service: SpecialistService,
    private guestService: GuestService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.specialistId = this.route.snapshot.paramMap.get('id');
    this.service.getSpecialistDetail(this.specialistId).subscribe((res) => {
      this.specialistDetail = res.data;
    });
  }
  ngOnInit(): void {
    console.log('Detail');
    console.log(this.guestService.showFooterForce);
    // this.guestService.showFooter.next(false);
    // this.guestService.showFooterForce = false;
    this.nextFollow();
  }
  leave() {
    if (this.activeList.length !== 0) this.activeList = '';
    else {
      this.guestService.showFooterForce = true;
      this.router.navigate(['specialist/all-specialists']);
    }
  }
  follow(specialist) {
    this.followSubject.next(specialist);
  }
  nextFollow() {
    this.followSubject
      .pipe(
        switchMap((specialist:any) => {
          const previousState = this.specialistDetail.is_follow;
          specialist.is_follow = !specialist.is_follow;
          return this.service.follow(specialist.id).pipe(
            tap(() => {}),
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
}
