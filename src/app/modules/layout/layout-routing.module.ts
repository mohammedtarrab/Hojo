import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { LayoutComponent } from './root/layout.component';
import { DashboardComponent } from '../dashboard/dashboard/dashboard.component';
import { GrantsListComponent } from '../grants/grants-list/grants-list.component';
import { MyArticlesComponent } from '../articles/my-articles/my-articles.component';
// layout/
const routes: Routes = [
  { path: '**', redirectTo: '', pathMatch: 'full' },
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardComponent },
      { path: 'grants', component: GrantsListComponent },
      { path: 'articles', component: MyArticlesComponent },
      // other layout-related routes
    ],
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LayoutRoutingModule {}
