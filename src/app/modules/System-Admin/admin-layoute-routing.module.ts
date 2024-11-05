import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayouteComponent } from './admin-layoute.component';
import { CompaniesComponent } from './components/Companies-Module/companies.component';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CompanyDetailsComponent } from './components/Companies-Module/company-details/company-details.component';
import { DashboardComponent } from './components/Dashboard/dashboard/dashboard.component';
//dashboard
const routes: Routes = [
  { path: '', redirectTo: availableRoutes.dashboard, pathMatch: 'full' },
  {
    path: availableRoutes.dashboard,
    data: {
      breadcrumb: availableRoutes.dashboard,
    },
    children: [
      {
        path: '',
        data: { breadcrumb: '' },
        component: DashboardComponent,
      },
      {
        path: availableRoutes.companies,
        component: CompaniesComponent,
        data: {
          breadcrumb: availableRoutes.companies,
        },
      },
      {
        path: availableRoutes.companyDetails,
        component: CompanyDetailsComponent,
        data: {
          breadcrumb: availableRoutes.companyDetails,
        },
      },
    ],
  },
  { path: '**', redirectTo: availableRoutes.dashboard, pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminLayouteRoutingModule {}
