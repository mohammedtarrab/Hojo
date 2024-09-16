import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutComponent } from './root/layout.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { LayoutRoutingModule } from './layout-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [LayoutComponent, SidebarComponent],
  imports: [CommonModule, LayoutRoutingModule, SharedModule,RouterModule],
  exports: [LayoutRoutingModule],
})
export class LayoutModule {}
