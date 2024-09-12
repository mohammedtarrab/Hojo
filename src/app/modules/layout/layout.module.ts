import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from './navbar/navbar.component';
import { LayoutComponent } from './root/layout.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { LayoutRoutingModule } from './layout-routing.module';
@NgModule({
  declarations: [NavbarComponent, LayoutComponent, SidebarComponent],
  imports: [CommonModule,LayoutRoutingModule],
  exports: [LayoutRoutingModule],
})
export class LayoutModule {}
