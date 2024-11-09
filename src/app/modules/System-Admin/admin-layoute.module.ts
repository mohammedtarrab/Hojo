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
  ],
  imports: [
    CommonModule,
    AdminLayouteRoutingModule,
    SharedModule,
    AgGridModule,
  ],
  exports: [SharedModule, AgGridModule],
})
export class AdminLayouteModule {}
