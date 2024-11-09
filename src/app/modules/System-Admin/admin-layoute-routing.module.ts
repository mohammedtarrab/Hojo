import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminLayouteComponent } from './admin-layoute.component';
import { CompaniesComponent } from './components/Companies-Module/companies.component';
import { availableRoutes } from 'src/app/core/constants/routes';
import { CompanyDetailsComponent } from './components/Companies-Module/company-details/company-details.component';
import { DashboardComponent } from './components/Dashboard/dashboard/dashboard.component';
import { AdminSpecialistComponent } from './components/Specialist-Module/admin-specialist/admin-specialist.component';
import { AdminArticlesComponent } from './components/Articles-Module/admin-articles/admin-articles.component';
import { AdminSpecialistDetailsComponent } from './components/Specialist-Module/admin-specialist-details/admin-specialist-details.component';
import { AdminArticleDetailsComponent } from './components/Articles-Module/admin-article-details/admin-article-details.component';
import { AdminGrantsComponent } from './components/Grants-Module/admin-grants/admin-grants.component';
import { AdminGrantDetailsComponent } from './components/Grants-Module/admin-grant-details/admin-grant-details.component';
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
        path:`${availableRoutes.companies}/:id`,
        component: CompanyDetailsComponent,
        data: {
          breadcrumb: availableRoutes.companyDetails,
        },
      },
      {
        path: availableRoutes.specialists,
        component: AdminSpecialistComponent,
        data: {
          breadcrumb: availableRoutes.specialists,
        },
      },
      {
        path: `${availableRoutes.specialists}/:id`, // Dynamic route for company detail
        component: AdminSpecialistDetailsComponent,
        data: { breadcrumb: availableRoutes.specialistDetails },
      },
      {
        path:availableRoutes.articles, // Dynamic route for company detail
        component: AdminArticlesComponent,
        data: { breadcrumb: availableRoutes.articles },
      },
      {
        path: `${availableRoutes.articles}/:id`, // Dynamic route for company detail
        component: AdminArticleDetailsComponent,
        data: { breadcrumb: availableRoutes.artilceDetails },
      },
      {
        path:availableRoutes.grants, // Dynamic route for company detail
        component: AdminGrantsComponent,  
        data: { breadcrumb: availableRoutes.grants },
      },
      {
        path: `${availableRoutes.grants}/:id`, // Dynamic route for company detail
        component: AdminGrantDetailsComponent,
        data: { breadcrumb: availableRoutes.grantDetails },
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
