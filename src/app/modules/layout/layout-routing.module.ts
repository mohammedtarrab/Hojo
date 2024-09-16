import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { LayoutComponent } from './root/layout.component';
import { DashboardComponent } from '../dashboard/dashboard/dashboard.component';
import { GrantsListComponent } from '../grants/grants-list/grants-list.component';
import { MyArticlesComponent } from '../articles/my-articles/my-articles.component';
// layout/
const routes: Routes = [
  { path: '', redirectTo: 'grants', pathMatch: 'full' },
  {
    path: '',
    children: [
      {
        path: 'grants',
        loadChildren: () =>
          import('./../grants/grants.module').then((m) => m.GrantsModule),
      },
    ],
  },
  // component: LayoutComponent,
  // children: [
  //   { path: 'dashboard', component: DashboardComponent },
  //   { path: 'grants', component: GrantsListComponent },
  //   {
  //     path: 'articles',
  //     loadChildren: () =>
  //       import('./../grants/grants.module').then((m) => m.GrantsModule),
  //   },
  //   // other layout-related routes
  // ],
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LayoutRoutingModule {}
