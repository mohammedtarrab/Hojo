import { Injectable } from '@angular/core';
import {
  Router,
  NavigationEnd,
  ActivatedRouteSnapshot,
  Data,
} from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import { filter, last, switchMap, tap } from 'rxjs/operators';
import { availableRoutes, breadcrumb } from 'src/app/core/constants/routes';

@Injectable({
  providedIn: 'root',
})
export class BreadcrumbsService {
  private readonly _breadcrumbs$ = new BehaviorSubject<any[]>([]);

  readonly breadcrumbs$ = this._breadcrumbs$.asObservable();
  parentRoute: any;
  constructor(private router: Router) {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        switchMap(() => {
          const root = this.router.routerState.snapshot.root;
          const breadcrumbs: any[] = [];
          this.addBreadcrumb(root, [], breadcrumbs);
          return of(breadcrumbs);
        }),
        tap((breadcrumbs) => this._breadcrumbs$.next(breadcrumbs))
      )
      .subscribe();
  }
  private addBreadcrumb(
    route: ActivatedRouteSnapshot,
    parentUrl: string[],
    breadcrumbs: any[]
  ) {
    if (!route) return;

    // Construct the current route URL
    const routeUrl = parentUrl.concat(route.url.map((url) => url.path));

    // Add breadcrumb for this route if the breadcrumb is defined
    if (route.data['breadcrumb']) {
      const breadcrumbItem = {
        label: this.getLabel(route.data),
        url: '/' + routeUrl.join('/'),
      };

      // Check if the breadcrumb already exists to avoid duplicates
      if (!breadcrumbs.some((b) => b.url === breadcrumbItem.url)) {
        breadcrumbs.push(breadcrumbItem);
      }
    }

    // Check if we're navigating to a dynamic route (e.g., "companies/:id")
    if (route.paramMap.has('id') && breadcrumbs.length !== 1) {
      // Manually insert the parent breadcrumb (e.g., "companies")

      const label = breadcrumbs[breadcrumbs.length - 1].label;

      const parentBreadcrumb: any = this.getLabelForParentRoute(label);
      // Add the parent breadcrumb at the start if it's not already in the list
      if (!breadcrumbs.some((b) => b.url === parentBreadcrumb.url)) {
        breadcrumbs.splice(1, 0, parentBreadcrumb); // Insert at the beginning of the breadcrumb list
      }
    }

    // Recursively add breadcrumbs for child routes if they exist
    if (route.firstChild) {
      this.addBreadcrumb(route.firstChild, routeUrl, breadcrumbs);
    }
  }

  private getLabelForParentRoute(route: string): any {
    let parentRoute: { label: string; url: string } | string;

    switch (route) {
      case availableRoutes.companyDetails:
        parentRoute = {
          label: breadcrumb[availableRoutes.companies].label,
          url: breadcrumb[availableRoutes.companies].url,
        };
        return parentRoute;
      case availableRoutes.specialistDetails:
        parentRoute = {
          label: breadcrumb[availableRoutes.specialists].label,
          url: breadcrumb[availableRoutes.specialists].url,
        };
        return parentRoute;
      case availableRoutes.artilceDetails:
        parentRoute = {
          label: breadcrumb[availableRoutes.articles].label,
          url: breadcrumb[availableRoutes.articles].url,
        };
        return parentRoute;
      case availableRoutes.grantDetails:
        parentRoute = {
          label: breadcrumb[availableRoutes.grants].label,
          url: breadcrumb[availableRoutes.grants].url,
        };
        return parentRoute;
      case availableRoutes.change_password:
        parentRoute = {
          label: breadcrumb['edit_profile'].label,
          url: breadcrumb['edit_profile'].url,
        };
        return parentRoute;
      default:
        parentRoute = route; // Default fallback
        break;
    }

    return parentRoute;
  }

  private getLabel(data: Data) {
    return typeof data['breadcrumb'] === 'function'
      ? data['breadcrumb'](data)
      : data['breadcrumb'];
  }
}
