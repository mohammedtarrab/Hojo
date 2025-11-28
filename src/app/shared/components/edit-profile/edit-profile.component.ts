import {
  Component,
  ElementRef,
  OnInit,
  QueryList,
  ViewChild,
} from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  UntypedFormArray,
  UntypedFormControl,
  UntypedFormGroup,
  Validators,
} from '@angular/forms';
import {
  area,
  city,
  industry,
  number_employee,
} from '../../constant/filter.constant';
import { AuthService } from 'src/app/modules/auth/services/auth.service';
import { Subscription } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { NumberValidator } from '../../validators/must-number';
import { Validation } from '../../validators/validations.validator';
import { noWhitespaceValidator } from '../../validators/noWhitespace.validator';

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.scss'],
})
export class EditProfileComponent implements OnInit {
  @ViewChild('experienceContainer') experienceContainer: QueryList<ElementRef>; // Get the form container reference

  workExperienceForm: UntypedFormGroup;
  profileForm: UntypedFormGroup;
  hide = true;
  industries = industry;
  areas = area;
  cities = city;
  numbers = number_employee;
  public id: any;
  sub: Subscription;
  user_type: any;
  grantTypes: { id: any; name: any }[];
  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private route: ActivatedRoute
  ) {
    this.user_type = this.auth.userType;
    this.buildExperienceForm();
    this.buildForm();
  }
  ngOnInit(): void {
    this.auth.getUserDetails(false).subscribe((res) => {
      const { following, ...userDetails } = res.data;
      if (this.user_type === 'company') {
        this.profileForm.patchValue({
          first_name: userDetails.first_name,
          last_name: userDetails.last_name,
          image: userDetails.image,
          bio: userDetails.bio,
          industry: userDetails.industry,
          area: userDetails.area,
          city: userDetails.city,
          phone_number: userDetails.phone_number,
          mobile_number: userDetails.mobile_number,
          number_of_employee: userDetails.number_of_employee,
        });
      } else {
        this.getTypes();
        this.profileForm.patchValue({
          first_name: userDetails.first_name,
          last_name: userDetails.last_name,
          image: userDetails.image,
          bio: userDetails.bio,
          area: userDetails.area,
          city: userDetails.city,
          phone_number: userDetails.phone_number,
          mobile_number: userDetails.mobile_number,
        });
        res.data.experience.forEach((element, i) => {
          if (i == 0) this.addExperience(element);
          else {
            this.addExperience(element);
          }
        });
      }
    });
    this.route.paramMap.subscribe((params) => {
      this.id = params.get('id');
    });
  }
  save() {
    if (this.profileForm.valid && this.workExperienceForm.valid) {
      const formData = new FormData();
      for (const key in this.profileForm.value) {
        if (this.profileForm.value.hasOwnProperty(key) && key !== 'image') {
          formData.append(key, this.profileForm.value[key]);
        }
      }

      // Append experiences
      if (this.user_type === 'specialist') {
        const experiences = (
          this.workExperienceForm.get('experiences') as FormArray
        ).value;
        formData.append('experiences', JSON.stringify(experiences));
      }

      const imageFile = this.getControl('image').value;
      if (imageFile) {
        formData.append('image', imageFile);
      }

      this.auth.savedUserDetails(formData, this.id).subscribe((res) => {});
    } else {
      this.profileForm.markAllAsTouched();
      this.workExperienceForm.markAllAsTouched();
      return;
    }
  }
  cancel() {
    this.auth.location.back();
  }
  getTypes(object?) {
    if (this.grantTypes) return;
    // object.isLoading = true;
    this.auth.getGrantType().subscribe((res) => {
      // object.isLoading = false;
      this.grantTypes = res.data;
    });
  }
  private buildForm(): void {
    if (this.user_type === 'company') {
      this.profileForm = this.fb.group({
        first_name: ['', [Validators.required, noWhitespaceValidator()]],
        last_name: ['', [Validators.required, noWhitespaceValidator()]],
        image: ['', [Validators.required]],
        bio: [
          '',
          [
            Validation.maxlengthfield,
            Validators.required,
            noWhitespaceValidator(),
          ],
        ],
        industry: ['', [Validators.required]],
        area: ['', [Validators.required]],
        city: ['', [Validators.required]],
        number_of_employee: ['', [Validators.required]],
        phone_number: ['', [Validators.required, NumberValidator.onlyNumbers]],
        mobile_number: ['', [Validators.required, NumberValidator.onlyNumbers]],
      });
    } else {
      this.profileForm = this.fb.group({
        first_name: ['', [Validators.required, noWhitespaceValidator()]],
        last_name: ['', [Validators.required, noWhitespaceValidator()]],
        image: ['', [Validators.required]],
        bio: [
          '',
          [
            Validation.maxlengthfield,
            Validators.required,
            noWhitespaceValidator(),
          ],
        ],
        area: ['', [Validators.required]],
        city: ['', [Validators.required]],
        phone_number: ['', [Validators.required, NumberValidator.onlyNumbers]],
        mobile_number: ['', [Validators.required, NumberValidator.onlyNumbers]],
      });
    }
  }
  getControl(control): AbstractControl {
    return this.profileForm.get(control) as AbstractControl;
  }
  buildExperienceForm() {
    this.workExperienceForm = this.fb.group({
      experiences: this.fb.array([]), // form array for experiences
    });
  }
  get experiencesArray(): UntypedFormArray {
    return this.workExperienceForm.get('experiences') as UntypedFormArray;
  }
  getWorkExperienceGroup(index: number): UntypedFormGroup {
    return this.experiencesArray.at(index) as UntypedFormGroup;
  }

  getWorkExperienceControl(control: string, index: number): UntypedFormControl {
    return this.getWorkExperienceGroup(index).get(
      control
    ) as UntypedFormControl;
  }
  addExperience(experience: any = null): void {
    const experienceGroup = this.fb.group({
      id: experience?.id ? experience?.id : null,
      description: [
        experience ? experience.description : '',
        [Validators.required, noWhitespaceValidator()],
      ],
      type: [experience ? experience.grant_type_id : 1],
      // type: [1],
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

  // ngOnDestroy(): void {
  //   this.sub.unsubscribe();
  // }
}
