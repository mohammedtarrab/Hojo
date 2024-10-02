import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { SpecialistLayoutRoutingModule } from './specialist-layout-routing.module';
import { SpecialistLayoutComponent } from './specialist-layout.component';
import { ArticlesListComponent } from './Blog/blog/blog.component';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MyArticlesComponent } from './My Articles/my-articles/my-articles.component';
import { ArticleDetailComponent } from './My Articles/article-detail/article-detail.component';
@NgModule({
  declarations: [
    SpecialistLayoutComponent,
    ArticlesListComponent,
    MyArticlesComponent,
    ArticleDetailComponent,
  ],
  imports: [
    CommonModule,
    SpecialistLayoutRoutingModule,
    ReactiveFormsModule,
    SharedModule,
    FormsModule,
  ],
})
export class SpecialistLayoutModule {}
