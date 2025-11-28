import {
  Component,
  EventEmitter,
  inject,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { GuestService } from 'src/app/modules/guest/services/guest-service.service';
import { follower } from 'src/app/modules/Specialist/specialist-section/specialist-detail/specialist-detail.component';

@Component({
  selector: 'app-follow-list',
  templateUrl: './follow-list.component.html',
  styleUrls: ['./follow-list.component.scss'],
})
export class FollowListComponent implements OnInit, OnDestroy {
  @Input('activeList') activeList = '';
  @Input('hide') hide: boolean = false;
  @Output('triggerFollow') triggerFollow: EventEmitter<any> =
    new EventEmitter<any>();
  @Input('followers') followers?: follower[];
  @Input('following') following: follower[];
  private g = inject(GuestService);
  emitEvent(follower) {
    // follower.is_follow = !follower.is_follow;
    if (this.activeList === 'following') {
      follower['followingI'] = true;
      this.triggerFollow.emit(follower);
    } else this.triggerFollow.emit(follower);
  }
  ngOnInit(): void {}
  ngOnDestroy(): void {
    this.g.activeList = '';
  }
}
