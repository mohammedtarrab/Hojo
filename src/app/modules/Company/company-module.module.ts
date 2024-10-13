import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from 'src/app/shared/shared.module';
import { CompanyRoutingModule } from './company-routing.module';
import { CompanyBlogComponent } from './company-blog/company-blog.component';
import { CompanyGrantsComponent } from './company-grants/company-grants.component';
import { CompanyLayoutComponent } from './company-layout.component';
import { CompanySpecialistComponent } from './company-specialist/company-specialist.component';
import { CompanyArticleDetailsComponent } from './company-blog/company-article-details/company-article-details.component';
import { CompanySpecialistDetailsComponent } from './company-specialist/company-specialist-details/company-specialist-details.component';
import { CompanyGrantDetailsComponent } from './company-grants/company-grant-details/company-grant-details.component';
@NgModule({
  declarations: [
    CompanyBlogComponent,
    CompanyGrantsComponent,
    CompanyLayoutComponent,
    CompanySpecialistComponent,
    CompanyArticleDetailsComponent,
    CompanySpecialistDetailsComponent,
    CompanyGrantDetailsComponent,
  ],
  imports: [CommonModule, CompanyRoutingModule, SharedModule],
})
export class CompanyModule {}
