import { NgModule } from '@angular/core';
import { ErrorViewerComponent } from './components/error-viewer/error-viewer.component';
import { CustomDialogComponent } from './components/custom-dialog/custom-dialog.component';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './material.module';
import { TranslateModule } from '@ngx-translate/core';
import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { NotifierComponent } from './components/notifier/notifier.component';
import { ImagePickerComponent } from './components/image-picker/image-picker.component';
import { SavedArticleComponent } from './components/saved-article/saved-article.component';
import { PaginationComponent } from './components/pagination/pagination.component';
import { GrantsListComponent } from './components/grants-list/grants-list.component';
import { DeleteDialogComponent } from './components/delete-dialog/delete-dialog.component';
import { GrantsComponent } from './components/grants/grants.component';
import { WorkExperienceComponent } from './components/work-experience/work-experience.component';
import { FollowListComponent } from './components/follow-list/follow-list.component';
import { ArticlesListComponent } from './components/articles-list/articles-list.component';
import { ReplayComponent } from './dialog/replay/replay.component';
import { SpecialistsListComponent } from './components/specialists-list/specialists-list.component';
import { SanitizerUrlPipe } from './pipes/sanitizerUrl.pipe';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { FilterComponent } from './components/filter/filter.component';
import { FilterTableComponent } from '../modules/System-Admin/shared/components/filter-list/filter-table.component';
import { TitleComponent } from './components/title/title.component';
import { MyFollowingComponent } from './components/my-following/my-following.component';
import { ChangePasswordComponent } from './components/change-password/change-password.component';
import { EditProfileComponent } from './components/edit-profile/edit-profile.component';
import { LogoutComponent } from './components/logout/logout.component';
import { RoleGuard } from '../core/guards/role-guard.guard';
import { LottieModule } from 'ngx-lottie';
import player from 'lottie-web';
import { GuestService } from '../modules/guest/services/guest-service.service';
import { MyProfileComponent } from './components/my-profile/my-profile.component';
import { WorkExperienceDialogComponent } from './dialog/work-experience-dialog/work-experience-dialog.component';
import { RouterModule } from '@angular/router';

export function playerFactory() {
  return player;
}
// import { SignInComponent } from '../modules/auth/components/sign-in/sign-in.component';
const declarations = [
  ErrorViewerComponent,
  CustomDialogComponent,
  NavbarComponent,
  NotifierComponent,
  ImagePickerComponent,
  SanitizerUrlPipe,
  FilterComponent,
  GrantsComponent,
  ArticlesListComponent,
  FooterComponent,
  GrantsListComponent,
  PaginationComponent,
  SpecialistsListComponent,
  DeleteDialogComponent,
  ReplayComponent,
  WorkExperienceComponent,
  SavedArticleComponent,
  FollowListComponent,
  TitleComponent,
  MyProfileComponent,
  EditProfileComponent,
  LogoutComponent,
  MyFollowingComponent,
  ChangePasswordComponent,
  WorkExperienceComponent,
  WorkExperienceDialogComponent,
  FilterTableComponent,
];

@NgModule({
  declarations,
  imports: [
    CommonModule,
    MaterialModule,
    TranslateModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule,
    LottieModule.forRoot({ player: playerFactory }),
  ], // Import CommonModule here, but don't include it in exports
  exports: [
    ...declarations,
    MaterialModule,
    TranslateModule,
    LottieModule,
    ReactiveFormsModule,
  ], // Export declarations so they can be used in other modules
  providers: [RoleGuard, GuestService],
})
export class SharedModule {}
