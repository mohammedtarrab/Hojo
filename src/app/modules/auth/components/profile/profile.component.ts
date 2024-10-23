// profile-form.component.ts
import {
  ChangeDetectorRef,
  Component,
  ElementRef,
  OnInit,
  QueryList,
  ViewChild,
} from '@angular/core';
import {
  FormArray,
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
  industry,
  number_employee,
} from 'src/app/shared/constant/filter.constant';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  @ViewChild('experienceContainer') experienceContainer: QueryList<ElementRef>; // Get the form container reference

  accessTranslation = availableRoutes.auth;
  profileForm: FormGroup;
  workExperienceForm: UntypedFormGroup;
  industries = industry;
  areas = area;
  cities = city;
  employeeCounts = number_employee;
  types: any[];
  role: string;
  isLoading = false;
  constructor(
    private fb: FormBuilder,
    public auth: AuthService,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef
  ) {
    this.route.params.subscribe((params) => {
      this.initializeForm();
      this.buildExperienceForm();
    });

    this.addExperience(true);
  }
  ngOnInit(): void {
    this.getTypes();
    console.log(this.auth.userType);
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
    if (this.types) return;
    // experience['isLoading'] = true;
    this.auth.getGrantType().subscribe((res) => {
      console.log(res.data);
      // experience['isLoading'] = false;
      this.types = res.data;
    });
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
      id: null,
      description: ['', isFirst ? Validators.required : null],
      type: [1],
    });

    this.experiencesArray.push(experienceGroup);
    // this.cd.detectChanges();
    setTimeout(() => {
      this.scrollToBottom();
    });
  }

  scrollToBottom(): void {
    if (this.experienceContainer && this.experienceContainer.length > 0) {
      const lastExperience: ElementRef = this.experienceContainer.last;
      lastExperience.nativeElement.scrollIntoView({ behavior: 'smooth' });
    }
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
      number_of_employee: [''],
    });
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
  // submitProfile() {
  //   if (this.profileForm.invalid) {
  //     this.profileForm.markAllAsTouched();
  //     return;
  //   } else {
  //     const profileData = {
  //       profile: this.profileForm.value,
  //       workExperience: (
  //         this.workExperienceForm.get('experiences') as UntypedFormArray
  //       ).value,
  //     };
  //     this.auth.updateProfile(profileData).subscribe((res) => {
  //       this.auth.router.navigate(['guest/']);
  //     });
  //   }
  // }

  submitProfile() {
    if (this.profileForm.valid) {
      const formData = new FormData();
      for (const key in this.profileForm.value) {
        if (this.profileForm.value.hasOwnProperty(key) && key !== 'image') {
          formData.append(key, this.profileForm.value[key]);
        }
      }

      // Append experiences
      if (this.auth.userType === 'specialist') {
        const experiences = (
          this.workExperienceForm.get('experiences') as FormArray
        ).value;
        formData.append('experiences', JSON.stringify(experiences));
      }

      const imageFile = this.getControl('image').value;
      if (imageFile) {
        formData.append('image', imageFile);
      }

      this.auth.updateProfile(formData).subscribe((res) => {
        this.auth.router.navigate(['guest/']);
      });
    } else {
      this.profileForm.markAllAsTouched();
    }
  }

  initializeForm() {
    this.buildProfileCompanyForm();
    if (this.auth.userType === 'specialist') {
      this.buildExperienceForm();
      this.profileForm.removeControl('industry');
      this.profileForm.removeControl('number_of_employee');
    }
  }
}
