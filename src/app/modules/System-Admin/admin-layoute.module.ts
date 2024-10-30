import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompaniesComponent } from './components/Companies-Module/companies.component';
import { AdminLayouteRoutingModule } from './admin-layoute-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { OverlayComponent } from './shared/components/filter-list/overlay/overlay.component';
import { SidebarComponent } from './core/sidebar/sidebar.component';
import { NavbarAdminComponent } from './core/navbar-admin/navbar-admin.component';
import { AdminLayouteComponent } from './admin-layoute.component';
import { AgGridModule } from 'ag-grid-angular'; // Use AgGridModule instead of AgGridAngular
import { AgGridParent } from './ag-grid-parent.class';

@NgModule({
  declarations: [
    CompaniesComponent,
    OverlayComponent,
    SidebarComponent,
    NavbarAdminComponent,
    AdminLayouteComponent,
  ],
  imports: [
    CommonModule,
    AdminLayouteRoutingModule,
    SharedModule,
    AgGridModule 
  ],
  exports: [SharedModule],
})
export class AdminLayouteModule {}
