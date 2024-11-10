import {
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  QueryList,
  ViewChild,
} from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  UntypedFormArray,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';

import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-admin-edit-profile',
  templateUrl: './admin-edit-profile.component.html',
  styleUrls: ['./admin-edit-profile.component.scss'],
})
export class AdminEditProfileComponent {
  profileForm: UntypedFormGroup;
  public id: any;
  sub: Subscription;
  user_type: any;
  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private route: ActivatedRoute
  ) {
    this.buildForm();
  }
  ngOnInit(): void {
    this.auth.getUserAdminDetails().subscribe((res) => {
      const userDetails = res.data;
      this.id = userDetails.id;
      this.profileForm.patchValue({
        first_name: userDetails.first_name,
        last_name: userDetails.last_name,
        image: userDetails.image,
      });
    });
  }
  save() {
    if (this.profileForm.valid) {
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

      this.auth.savedUserAdminDetails(formData, this.id).subscribe((res) => {});
    } else {
      this.profileForm.markAllAsTouched();
      return;
    }
  }
  cancel() {
    this.auth.router.navigate(['../']);
  }
  private buildForm(): void {
    this.profileForm = this.fb.group({
      first_name: ['', [Validators.required]],
      last_name: ['', [Validators.required]],
      image: ['', [Validators.required]],
    });
  }
  getControl(control): AbstractControl {
    return this.profileForm.get(control) as AbstractControl;
  }
}
