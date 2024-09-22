// profile-form.component.ts
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  accessTranslation = availableRoutes.auth;
  profileForm: FormGroup;
  industries: string[] = ['Technology', 'Healthcare', 'Finance', 'Education'];
  areas: string[] = ['North', 'South', 'East', 'West'];
  cities: string[] = ['New York', 'Los Angeles', 'Chicago', 'Houston'];
  employeeCounts: string[] = ['1-10', '11-50', '51-200', '201-500', '501-1000'];

  constructor(private fb: FormBuilder) {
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
      console.log(this.profileForm.value);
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
      console.log(this.profileForm.value);
    }
  }
}
