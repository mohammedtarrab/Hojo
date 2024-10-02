import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SpecialistLayoutComponent } from './specialist-layout.component';
import { MyArticlesComponent } from './My Articles/my-articles/my-articles.component';
import { ArticlesListComponent } from './Blog/blog/blog.component';
import { AddArticleComponent } from './My Articles/add-article/add-article.component';
import { EditArticleComponent } from './My Articles/edit-article/edit-article.component';
import { ArticleDetailComponent } from './My Articles/article-detail/article-detail.component';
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
        component: EditArticleComponent,
      },
      {
        path: 'article-detail/:id',
        component: ArticleDetailComponent,
      },
      {
        path: 'articles-list',
        component: ArticlesListComponent,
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
