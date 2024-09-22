import { NgModule } from '@angular/core';
import { ErrorViewerComponent } from './components/error-viewer/error-viewer.component';
import { CustomDialogComponent } from './components/custom-dialog/custom-dialog.component';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './material.module';
import { TranslateModule } from '@ngx-translate/core';
import { NavbarComponent } from '../modules/layout/navbar/navbar.component';
import { NotifierComponent } from './components/notifier/notifier.component';
import { ImagePickerComponent } from './components/image-picker/image-picker.component';
import { SanitizerUrlPipe } from './pipes/sanitizerUrl.pipe';
import { FilterComponent } from './components/filter/filter.component';
import { LottieModule } from 'ngx-lottie';
import player from 'lottie-web';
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
  // SignInComponent
];

@NgModule({
  declarations,
  imports: [
    CommonModule,
    MaterialModule,
    TranslateModule,
    LottieModule.forRoot({ player: playerFactory }),
  ], // Import CommonModule here, but don't include it in exports
  exports: [...declarations, MaterialModule, TranslateModule, LottieModule], // Export declarations so they can be used in other modules
  providers: [],
})
export class SharedModule {}
