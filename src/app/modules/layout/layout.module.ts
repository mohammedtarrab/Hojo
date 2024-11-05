import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutComponent } from './root/layout.component';
import { LayoutRoutingModule } from './layout-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { NavbarAdminComponent } from './components/navbar-admin/navbar-admin.component';
@NgModule({
  declarations: [LayoutComponent, SidebarComponent, NavbarAdminComponent],
  imports: [CommonModule, LayoutRoutingModule, SharedModule, RouterModule],
  exports: [LayoutRoutingModule, SharedModule],
})
export class LayoutModule {}
