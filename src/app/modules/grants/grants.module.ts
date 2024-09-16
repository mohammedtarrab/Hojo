import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { grantsRoutingModule } from './grants-routing.module';
import { NavbarComponent } from '../layout/navbar/navbar.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { GrantsListComponent } from './grants-list/grants-list.component';
@NgModule({
  declarations: [GrantsListComponent],
  imports: [CommonModule, SharedModule],
  exports: [grantsRoutingModule],
  providers: [],
})
export class GrantsModule {}
