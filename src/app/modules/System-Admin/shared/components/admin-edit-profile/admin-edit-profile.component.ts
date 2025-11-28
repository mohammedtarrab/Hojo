import { Component } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';

import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { noWhitespaceValidator } from 'src/app/shared/validators/noWhitespace.validator';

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
  editMode = true;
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

  private buildForm(): void {
    this.profileForm = this.fb.group({
      first_name: ['', [Validators.required, noWhitespaceValidator()]],
      last_name: ['', [Validators.required, noWhitespaceValidator()]],
      image: ['', [Validators.required]],
    });
  }

  navigateChangePassword() {
    this.editMode = !this.editMode;
    this.auth.router.navigate(['change-password', this.id], {
      relativeTo: this.route,
    });
  }
  getControl(control): AbstractControl {
    return this.profileForm.get(control) as AbstractControl;
  }
}
