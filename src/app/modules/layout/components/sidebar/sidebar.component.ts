import {
  Component,
  ElementRef,
  EventEmitter,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { Subscription } from 'rxjs';
import { availableRoutes, routes } from 'src/app/core/constants/routes';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { IRoute } from 'src/app/modules/System-Admin/shared/interfaces/routes.interface';
import { MatDrawer } from '@angular/material/sidenav';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent implements OnInit {
  @Output() getSidebarDrawer = new EventEmitter<any>();
  @ViewChild('searchInput') searchInput: ElementRef;
  @ViewChild('drawer') drawer: MatDrawer;

  accessTranslation = availableRoutes.admin;
  isShowing: boolean = false;
  active: string = 'allModules';
  routes: IRoute[] = routes;
  sidenavInit = false;
  permissions?: string[];
  hasPermissions: boolean = false;

  constructor(
    private router: Router,
    private auth: AuthService,
    public translate: TranslateService
  ) {}

  ngOnInit(): void {
    /** Subscribes to the user observable to get user permissions. */
  }
  // isActive(route: string): boolean {
  //   // console.log(this.router.isActive(route,true));
  //   console.log(route);
  //   console.log(this.router);
  //   return this.router.isActive(route, true) || this.router.isActive(route + '/company-details', true);
  // }
  /**
   * Lifecycle hook that is called after the view has been initialized.
   * Emits the drawer reference to the parent component using the event emitter.
   */
  ngAfterViewInit(): void {
    this.getSidebarDrawer.emit(this.drawer);
  }

  checkRoute(url: string) {
    const currentUrl = this.router.url.split('?')[0];
    if (currentUrl.includes(url)) return true;
    return false;
  }

  /**
   * Toggles the visibility of the sidebar.
   * Sets the sidenavInit flag to true when toggling.
   * @returns {void}
   */
  flipShow(): void {
    this.sidenavInit = true;
    this.isShowing = !this.isShowing;
  }
  closeAll() {
    this.drawer.close();
  }

  /**
   * Resets the search input value in the sidebar.
   * @returns {void}
   */
}
