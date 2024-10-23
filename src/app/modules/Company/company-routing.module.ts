import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CompanyLayoutComponent } from './company-layout.component';
import { CompanyGrantsComponent } from './company-grants/company-grants.component';
import { CompanySpecialistComponent } from './company-specialist/company-specialist.component';
import { CompanyBlogComponent } from './company-blog/company-blog.component';
import { CompanyGrantDetailsComponent } from './company-grants/company-grant-details/company-grant-details.component';
import { CompanyArticleDetailsComponent } from './company-blog/company-article-details/company-article-details.component';
import { CompanySpecialistDetailsComponent } from './company-specialist/company-specialist-details/company-specialist-details.component';
import { CanDeactivateGuard } from 'src/app/core/guards/CanDeactivate.guard';
import { MyFollowingComponent } from 'src/app/shared/components/my-following/my-following.component';
import { GuestGuard } from 'src/app/core/guards/guest-guard.guard';

const routes: Routes = [
  {
    path: '',
    // canActivate: [GuestGuard],
    component: CompanyLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'grants',
        pathMatch: 'full',
      },
      {
        path: 'grants',
        component: CompanyGrantsComponent,
      },
      {
        path: 'grant/details/:id',
        component: CompanyGrantDetailsComponent,
      },
      {
        path: 'all-specialists',
        component: CompanySpecialistComponent,
      },
      {
        path: 'specialist-details/:id',
        component: CompanySpecialistDetailsComponent,
        canDeactivate: [CanDeactivateGuard],
      },
      {
        path: 'my-following',
        component: CompanySpecialistDetailsComponent,
        canDeactivate: [CanDeactivateGuard],
        data: {
          source: 'profile',
        },
      },
      {
        path: 'blogs',
        component: CompanyBlogComponent,
        // data: {
        //   user_type: 'company',
        //   path: 'blogs ',
        // },
        // providers: [
        //   {
        //     provide: BLOG_DATA,
        //     useValue: { user_type: 'company', path: 'blog' },
        //   },
        // ],
      },
      {
        path: 'article-details/:id',
        component: CompanyArticleDetailsComponent,
      },
    ],
  },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CompanyRoutingModule {}
