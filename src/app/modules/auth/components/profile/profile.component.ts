// profile-form.component.ts
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from '../../services/auth.service';
import { area, city, number_employee } from 'src/app/shared/constant/filter.constant';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  accessTranslation = availableRoutes.auth;
  profileForm: FormGroup;
  industries=city;
  areas=area
  cities =city;
  employeeCounts=number_employee;

  constructor(private fb: FormBuilder , private auth:AuthService) {
    this.buildProfileForm();
  }
  buildProfileForm() {
    this.profileForm = this.fb.group({
      image: ['', Validators.required],
      bio: ['', [Validators.required, Validators.maxLength(60)]],
      industry: [''],
      area: [''],
      city: [''],
      employee_number: [''],
    });
  }
  onSubmit() {
    if (this.profileForm.valid) {
      // Submit form logic
    }
  }

  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.profileForm.patchValue({ profilePicture: file });
    }
  }
  getControl(control: string): FormControl {
    return this.profileForm.get(control) as FormControl;
  }
  submitProfile() {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    } else {
      this.auth.profile(this.profileForm.value)
    }
  }
}
