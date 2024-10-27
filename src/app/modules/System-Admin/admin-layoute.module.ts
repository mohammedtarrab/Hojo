import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CompaniesComponent } from './components/Companies-Module/companies.component';
import { AdminLayouteRoutingModule } from './admin-layoute-routing.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { AgGridModule } from 'ag-grid-angular'; // Import AgGridModule
import { OverlayComponent } from './shared/components/filter-list/overlay/overlay.component';

@NgModule({
  declarations: [CompaniesComponent,OverlayComponent],
  imports: [
    CommonModule,
    AdminLayouteRoutingModule,
    SharedModule,
    AgGridModule
  ]
})
export class AdminLayouteModule { }
