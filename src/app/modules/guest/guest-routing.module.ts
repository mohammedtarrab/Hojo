import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SpecialistComponent } from './specialist/specialist.component';
import { availableRoutes } from 'src/app/core/constants/routes';
import { HomePageComponent } from './home-page/home-page.component';
import { BlogComponent } from './blog/blog.component';
import { GrantsComponent } from './grants/grants.component';
import { GuestLayoutComponent } from './guest-layout/guest-layout.component';

// Guest
const routes: Routes = [
  {
    path: '',
    component: GuestLayoutComponent,
    children: [
      {
        path: '', // Specialists path
        redirectTo: availableRoutes.home,
        pathMatch: 'full',
      },
      {
        path: availableRoutes.home, // Specialists path
        component: HomePageComponent,
      },
      {
        path: availableRoutes.specialists, // Specialists path
        component: SpecialistComponent,
      },
      {
        path: 'articles', // Blog path
        component: BlogComponent,
      },
      {
        path: availableRoutes.grants, // Grants path
        component: GrantsComponent,
      },
    ],
  },
  {
    path: '**', // Wildcard route for a 404 page or redirection
    redirectTo: availableRoutes.home, // Redirect to the home page
    pathMatch: 'full', // This ensures it's a full match
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GuestRoutingModule {}
