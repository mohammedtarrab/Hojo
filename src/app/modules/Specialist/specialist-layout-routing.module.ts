import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SpecialistLayoutComponent } from './specialist-layout.component';
import { MyArticlesComponent } from './My Articles/my-articles/my-articles.component';
import { ArticlesListComponent } from './Blog/blog/blog.component';
import { AddArticleComponent } from './My Articles/add-article/add-article.component';
import { EditArticleComponent } from './My Articles/edit-article/edit-article.component';
import { ArticleDetailComponent } from './My Articles/article-detail/article-detail.component';
import { AllSpecialistComponent } from './specialist-section/all-specialist/all-specialist.component';
import { SpecialistDetailComponent } from './specialist-section/specialist-detail/specialist-detail.component';
import { AuthGuard } from 'src/app/core/guards/authentication.guard';
import { CanDeactivateGuard } from 'src/app/core/guards/CanDeactivate.guard';
// specialist
const routes: Routes = [
  {
    path: '',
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
        path: 'article-detail/:id',
        component: ArticleDetailComponent,
      },
      {
        path: 'articles-list',
        component: ArticlesListComponent,
      },
      {
        path: 'all-specialist',
        component: AllSpecialistComponent,
      },
      {
        path: 'specialist-detail/:id',
        component: SpecialistDetailComponent,
        canDeactivate: [CanDeactivateGuard],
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
