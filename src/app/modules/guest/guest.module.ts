import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';
import { SpecialistComponent } from './specialist/specialist.component';
import { GrantsComponent } from './grants/grants.component';
import { BlogComponent } from './blog/blog.component';
import { HomePageComponent } from './home-page/home-page.component';
import { GuestRoutingModule } from './guest-routing.module';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { GuestLayoutComponent } from './guest-layout/guest-layout.component';
import { ReactiveFormsModule } from '@angular/forms'; 
@NgModule({
  declarations: [
    GrantsComponent,
    BlogComponent,
    SpecialistComponent,
    HomePageComponent,
    GuestLayoutComponent
  ],
  imports: [CommonModule, SharedModule,RouterModule,GuestRoutingModule,ReactiveFormsModule],
  exports: [GuestRoutingModule],
})
export class GuestModule {}
