import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { Subscription, Observable } from 'rxjs';
import { BreadcrumbsService } from '../services/breadcrumbs.service';
import { TranslateService } from '@ngx-translate/core';
import { availableRoutes } from 'src/app/core/constants/routes';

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
  accessTranslation = availableRoutes.adminManagment
  private LanguageSub: Subscription;
  constructor(
    private breadcrumbService: BreadcrumbsService,
    private translateService: TranslateService
  ) {}
  ngOnInit(): void {
    this.breadcrumbs$ = this.breadcrumbService.breadcrumbs$;
    console.log(this.breadcrumbs$);
    this.LanguageSub = this.translateService.onLangChange.subscribe((event) => {
      this.breadcrumbs$ = this.breadcrumbService.breadcrumbs$;
    });
  }
}
