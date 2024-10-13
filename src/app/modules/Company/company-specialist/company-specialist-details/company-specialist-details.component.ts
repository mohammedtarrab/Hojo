import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { catchError, EMPTY, Subject, switchMap, tap } from 'rxjs';
import { CanComponentDeactivate } from 'src/app/core/guards/CanDeactivate.guard';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';
import { SpecialistService } from 'src/app/modules/Specialist/Services/specialist.service';
import { specialistDetail } from 'src/app/modules/Specialist/specialist-section/specialist-detail/specialist-detail.component';

@Component({
  selector: 'app-company-specialist-details',
  templateUrl: './company-specialist-details.component.html',
  styleUrls: ['./company-specialist-details.component.scss'],
})
export class CompanySpecialistDetailsComponent
  implements CanComponentDeactivate, OnInit
{
  activeList = '';
  specialistDetail: specialistDetail;
  private followSubject = new Subject<{ specialist: any }>();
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
      this.router.navigate(['company/all-specialists']);
    }
  }
  follow(specialist) {
    this.followSubject.next(specialist);
  }
  nextFollow() {
    this.followSubject
      .pipe(
        switchMap((specialist: any) => {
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
