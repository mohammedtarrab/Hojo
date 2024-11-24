import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompaniesComponent } from './components/Companies-Module/companies.component';
import { AdminLayouteRoutingModule } from './admin-layoute-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { OverlayComponent } from './shared/components/filter-list/overlay/overlay.component';
// import { SidebarComponent } from './core/sidebar/sidebar.component';
// import { NavbarAdminComponent } from './core/navbar-admin/navbar-admin.component';
import { AdminLayouteComponent } from './admin-layoute.component';
import { AgGridModule } from 'ag-grid-angular'; // Use AgGridModule instead of AgGridAngular
import { CompanyDetailsComponent } from './components/Companies-Module/company-details/company-details.component';
import { StatusComponent } from './shared/cell-renderer/status/status.component';
import { ActionComponent } from './shared/cell-renderer/action/action.component';
import { AccepteComponent } from './shared/dialogs/accepte/accepte.component';
import { RejectComponent } from './shared/dialogs/reject/reject.component';
import { AdminSpecialistComponent } from './components/Specialist-Module/admin-specialist/admin-specialist.component';
import { AdminSpecialistDetailsComponent } from './components/Specialist-Module/admin-specialist-details/admin-specialist-details.component';
import { AdminArticlesComponent } from './components/Articles-Module/admin-articles/admin-articles.component';
import { AdminArticleDetailsComponent } from './components/Articles-Module/admin-article-details/admin-article-details.component';
import { AdminGrantsComponent } from './components/Grants-Module/admin-grants/admin-grants.component';
import { AdminGrantDetailsComponent } from './components/Grants-Module/admin-grant-details/admin-grant-details.component';
import { NameCellComponent } from './shared/cell-renderer/name-cell/name-cell.component';
import { GrantTypesComponent } from './components/Grants_Types-Module/grant-types/grant-types.component';
import { IndustriesComponent } from './components/Industries-Module/industries/industries.component';
import { TypeActionComponent } from './shared/cell-renderer/type-action/type-action.component';
import { DeleteGrantTypeDialogComponent } from './shared/dialogs/delete-grant-type-dialog/delete-grant-type-dialog.component';
import { TypeDialogComponent } from './shared/dialogs/type-dialog/type-dialog.component';
import { AdminProfileComponent } from './core/admin-profile/admin-profile.component';
import { AdminEditProfileComponent } from './shared/components/admin-edit-profile/admin-edit-profile.component';
import { AdminChangePasswordComponent } from './shared/components/admin-change-password/admin-change-password.component';
import { HeaderEditProfileComponent } from './shared/components/header-edit-profile/header-edit-profile.component';
import { PaginationDashboardComponent } from './shared/components/pagination-dashboard/pagination-dashboard.component';
import { DashboardComponent } from './components/Dashboard/dashboard.component';
import { PublishDialogComponent } from './shared/dialogs/publish-dialog/publish-dialog.component';
import { DoughnutComponent } from './components/Dashboard/doughnut/doughnut.component';
import { LineCharComponent } from './components/Dashboard/line-char/line-char.component';
import { BarCharComponent } from './components/Dashboard/bar-char/bar-char.component';
import { OverallStatisticsComponent } from './components/Dashboard/overall-statistics/overall-statistics.component';
import { NgChartsModule } from 'ng2-charts'; // for ng2-charts version 2.x or 3.x


@NgModule({
  declarations: [
    CompaniesComponent,
    OverlayComponent,
    // SidebarComponent,
    // NavbarAdminComponent,
    AdminLayouteComponent,
    CompanyDetailsComponent,
    StatusComponent,
    ActionComponent,
    AccepteComponent,
    RejectComponent,
    AdminSpecialistComponent,
    NameCellComponent,
    AdminArticlesComponent,
    AdminArticleDetailsComponent,
    AdminGrantsComponent,
    AdminGrantDetailsComponent,
    AdminSpecialistDetailsComponent,
    GrantTypesComponent,
    IndustriesComponent,
    TypeActionComponent,
    DeleteGrantTypeDialogComponent,
    TypeDialogComponent,
    AdminProfileComponent,
    AdminEditProfileComponent,
    PaginationDashboardComponent,
    PublishDialogComponent,
    DashboardComponent,
    DoughnutComponent,
    LineCharComponent,
    BarCharComponent,
    OverallStatisticsComponent,
    AdminChangePasswordComponent,
    HeaderEditProfileComponent
  ],
  imports: [
    CommonModule,
    AdminLayouteRoutingModule,
    SharedModule,
    AgGridModule,
    NgChartsModule,
  ],
  exports: [SharedModule, AgGridModule],
})
export class AdminLayouteModule {}
