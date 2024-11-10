import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { Subscription, Observable } from 'rxjs';
import { BreadcrumbsService } from '../../services/breadcrumbs.service';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { MyProfileComponent } from 'src/app/shared/components/my-profile/my-profile.component';
import { MatDialog } from '@angular/material/dialog';
import { AdminProfileComponent } from 'src/app/modules/System-Admin/core/admin-profile/admin-profile.component';

@Component({
  selector: 'app-navbar-admin',
  templateUrl: './navbar-admin.component.html',
  styleUrls: ['./navbar-admin.component.scss'],
})
export class NavbarAdminComponent implements OnInit {
  @Output() toggleLanguage = new EventEmitter();
  @Input('drawer') drawer;
  @ViewChild('editArrival') editArrival;
  breadcrumbs$!: Observable<any[]>;
  accessTranslation = availableRoutes.admin;
  private LanguageSub: Subscription;
  constructor(
    private breadcrumbService: BreadcrumbsService,
    private translateService: TranslateService,
    private dialog: MatDialog,
  ) {}
  ngOnInit(): void {
    this.breadcrumbs$ = this.breadcrumbService.breadcrumbs$;
    this.LanguageSub = this.translateService.onLangChange.subscribe((event) => {
      this.breadcrumbs$ = this.breadcrumbService.breadcrumbs$;
    });
  }
  openProfile() {
    const dialogRef = this.dialog.open(AdminProfileComponent, {
      width: '332px',
      height: '311px',
      position: { top: '75px', right: '125px' }, // Control dialog position
    });
    dialogRef.afterClosed().subscribe((result) => {});
  }
}
