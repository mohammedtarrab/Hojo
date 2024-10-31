import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayouteComponent } from './admin-layoute.component';
import { CompaniesComponent } from './components/Companies-Module/companies.component';
import { BreadcrumbsService } from './core/services/breadcrumbs.service';
import { availableRoutes } from 'src/app/core/constants/routes';
const routes: Routes = [
  {
    path: '',
    component: AdminLayouteComponent,
    data: {
      breadcrumb: availableRoutes.dashboard,
    },
    children: [
      {
        path: 'companies',
        component: CompaniesComponent,
        data: {
          breadcrumb: availableRoutes.companies,
        },
      },
    ],
  },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminLayouteRoutingModule {}
