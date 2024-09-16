import { NgModule } from '@angular/core';
import { ErrorViewerComponent } from './components/error-viewer/error-viewer.component';
import { CustomDialogComponent } from './components/custom-dialog/custom-dialog.component';
import { CommonModule } from '@angular/common';
import { MaterialModule } from './material.module';
import { TranslateModule } from '@ngx-translate/core';
import { NavbarComponent } from '../modules/layout/navbar/navbar.component';
// import { SignInComponent } from '../modules/auth/components/sign-in/sign-in.component';
const declarations = [
  ErrorViewerComponent,
  CustomDialogComponent,
  NavbarComponent,
  // SignInComponent
];

@NgModule({
  declarations,
  imports: [CommonModule, MaterialModule, TranslateModule], // Import CommonModule here, but don't include it in exports
  exports: [...declarations, MaterialModule, TranslateModule], // Export declarations so they can be used in other modules
  providers: [],
})
export class SharedModule {}
