import { Component, Input, OnInit } from '@angular/core';
import { AbstractControl, UntypedFormGroup } from '@angular/forms';
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Component({
  selector: 'app-header-edit-profile',
  templateUrl: './header-edit-profile.component.html',
  styleUrls: ['./header-edit-profile.component.scss'],
})
export class HeaderEditProfileComponent {
  @Input('profileForm') profileForm: UntypedFormGroup;
  @Input('id') id: number | string;
  @Input('editMode') editMode: boolean;
  constructor(private auth: AuthService) {}
  save() {
    if (this.profileForm.valid) {
      if (this.editMode) {
        const formData = new FormData();
        for (const key in this.profileForm.value) {
          if (this.profileForm.value.hasOwnProperty(key) && key !== 'image') {
            formData.append(key, this.profileForm.value[key]);
          }
        }

        const imageFile = this.getControl('image').value;
        if (imageFile) {
          formData.append('image', imageFile);
        }

        this.auth
          .savedUserAdminDetails(formData, this.id)
          .subscribe((res) => {});
      } else {
        this.auth.changePassword(this.profileForm.value).subscribe({
          next: (res) => {
            this.auth.location.back();
          },
        });
      }
    } else {
      this.profileForm.markAllAsTouched();
      return;
    }
  }
  cancel() {
    this.auth.location.back();
  }
  getControl(control): AbstractControl {
    return this.profileForm.get(control) as AbstractControl;
  }
}
