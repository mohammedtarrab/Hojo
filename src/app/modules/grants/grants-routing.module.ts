import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';
import { DashboardComponent } from '../dashboard/dashboard/dashboard.component';
import { GrantsListComponent } from '../grants/grants-list/grants-list.component';
import { MyArticlesComponent } from '../articles/my-articles/my-articles.component';
// layout/
const routes: Routes = [
  { path: '**', component: GrantsListComponent },
  {
    path: '',
    component: GrantsListComponent,
  },
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class grantsRoutingModule {}
