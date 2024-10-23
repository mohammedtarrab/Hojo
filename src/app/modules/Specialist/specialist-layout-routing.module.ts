import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SpecialistLayoutComponent } from './specialist-layout.component';
import { MyArticlesComponent } from './My Articles/my-articles/my-articles.component';
import { AddArticleComponent } from './My Articles/add-article/add-article.component';
import { EditArticleComponent } from './My Articles/edit-article/edit-article.component';
import { ArticleDetailComponent } from './My Articles/article-detail/article-detail.component';
import { AllSpecialistComponent } from './specialist-section/all-specialist/all-specialist.component';
import { SpecialistDetailComponent } from './specialist-section/specialist-detail/specialist-detail.component';
import { AuthGuard } from 'src/app/core/guards/authentication.guard';
import { CanDeactivateGuard } from 'src/app/core/guards/CanDeactivate.guard';
// import { BLOG_DATA } from '../guest/blog/blog.component'; // Adjust the path as necessary
import { BlogComponent } from '../guest/blog/blog.component';
import { EditProfileComponent } from 'src/app/shared/components/edit-profile/edit-profile.component';
import { GuestGuard } from 'src/app/core/guards/guest-guard.guard';
// specialist
const routes: Routes = [
  {
    path: '',
    // canActivate:[GuestGuard],
    component: SpecialistLayoutComponent,
    children: [
      {
        path: '',
        redirectTo: 'my-articles',
        pathMatch: 'full',
      },
      {
        path: 'my-articles',
        component: MyArticlesComponent,
      },
      {
        path: 'add-article',
        component: AddArticleComponent,
      },
      {
        path: 'edit-article/:id',
        component: AddArticleComponent,
        // component: EditArticleComponent,
      },
      {
        path: 'article-details/:id',
        component: ArticleDetailComponent,
      },
      {
        path: 'blogs',
        component: BlogComponent,
        data: {
          user_type: 'specialist',
          path: 'blogs ',
        },
        // providers: [
        //   {
        //     provide: BLOG_DATA,
        //     useValue: { user_type: 'specialist', path: 'blogs ' },
        //   },
        // ],
      },
      {
        path: 'all-specialists',
        component: AllSpecialistComponent,
      },
      {
        path: 'specialist-details/:id',
        component: SpecialistDetailComponent,
        canDeactivate: [CanDeactivateGuard],
      },
      {
        path: ':user_type/edit-profile/:id',
        component: EditProfileComponent,
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'my-articles',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SpecialistLayoutRoutingModule {}
