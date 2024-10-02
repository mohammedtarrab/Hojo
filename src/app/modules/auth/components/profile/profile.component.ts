// profile-form.component.ts
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  UntypedFormArray,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';
import { AuthService } from '../../services/auth.service';
import {
  area,
  city,
  number_employee,
} from 'src/app/shared/constant/filter.constant';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent {
  accessTranslation = availableRoutes.auth;
  profileForm: FormGroup;
  workExperienceForm: UntypedFormGroup;
  industries = city;
  areas = area;
  cities = city;
  employeeCounts = number_employee;
  types: any[];
  role: string;
  isLoading = false;
  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private route: ActivatedRoute
  ) {
    this.route.params.subscribe((params) => {
      this.role = params['role'];
      this.initializeForm(); // Call a method to initialize the form based on the role
      this.buildExperienceForm();
    });
    this.buildProfileCompanyForm();

    // Add an initial experience row
    this.addExperience(true);
  }
  buildExperienceForm() {
    this.workExperienceForm = this.fb.group({
      experiences: this.fb.array([]), // form array for experiences
    });
  }
  get experiencesArray(): UntypedFormArray {
    return this.workExperienceForm.get('experiences') as UntypedFormArray;
  }
  getTypes() {
    // this.isLoading = true;
  }
  getWorkExperienceGroup(index: number): UntypedFormGroup {
    return this.experiencesArray.at(index) as UntypedFormGroup;
  }

  getWorkExperienceControl(control: string, index: number): UntypedFormControl {
    return this.getWorkExperienceGroup(index).get(
      control
    ) as UntypedFormControl;
  }
  addExperience(isFirst: boolean = false): void {
    const experienceGroup = this.fb.group({
      work: ['', isFirst ? Validators.required : null],
      type: [''],
    });

    this.experiencesArray.push(experienceGroup);
  }

  // Method to remove an experience row
  removeExperience(index: number): void {
    this.experiencesArray.removeAt(index);
  }

  isFirstControlInvalid(): boolean {
    const firstControl = this.experiencesArray.at(0)?.get('work');
    return !!firstControl && firstControl.invalid && firstControl.touched;
  }
  buildProfileCompanyForm() {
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
      const profileData = {
        profile: this.profileForm.value,
        workExperience: (
          this.workExperienceForm.get('experiences') as UntypedFormArray
        ).value,
      };
      this.auth.profile(profileData);
    }
  }

  initializeForm() {
    this.buildProfileCompanyForm();
    if (this.role === 'specialist') {
      this.buildExperienceForm();
      this.profileForm.removeControl('industry');
      this.profileForm.removeControl('employee_number');
    }
  }
}
