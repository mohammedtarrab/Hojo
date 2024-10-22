import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module';
import { SpecialistLayoutRoutingModule } from './specialist-layout-routing.module';
import { SpecialistLayoutComponent } from './specialist-layout.component';
import { BlogComponent } from './Blog/blog/blog.component';
import { FormsModule } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { MyArticlesComponent } from './My Articles/my-articles/my-articles.component';
import { ArticleDetailComponent } from './My Articles/article-detail/article-detail.component';
import { AddArticleComponent } from './My Articles/add-article/add-article.component';
import { AllSpecialistComponent } from './specialist-section/all-specialist/all-specialist.component';
import { SpecialistDetailComponent } from './specialist-section/specialist-detail/specialist-detail.component';
import { CanDeactivateGuard } from 'src/app/core/guards/CanDeactivate.guard';
import { EditorComponent } from '@tinymce/tinymce-angular';
// import { AgGridModule } from 'ag-grid-angular';

// import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { HttpClientModule } from '@angular/common/http';
// import { AngularEditorModule } from '@kolkov/angular-editor';
@NgModule({
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  declarations: [
    SpecialistLayoutComponent,
    BlogComponent,
    MyArticlesComponent,
    ArticleDetailComponent,
    AddArticleComponent,
    AllSpecialistComponent,
    SpecialistDetailComponent,
  ],
  imports: [
    CommonModule,
    SpecialistLayoutRoutingModule,
    ReactiveFormsModule,
    SharedModule,
    FormsModule,
    HttpClientModule,
    EditorComponent,
    // AgGridModule
  ],
  // providers: [CanDeactivateGuard],
})
export class SpecialistLayoutModule {}
