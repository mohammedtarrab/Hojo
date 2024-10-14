import { Component } from '@angular/core';
import {
  FormBuilder,
  FormControl,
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

@Component({
  selector: 'app-edit-profile',
  templateUrl: './edit-profile.component.html',
  styleUrls: ['./edit-profile.component.scss'],
})
export class EditProfileComponent {
  profileForm: UntypedFormGroup;
  hide = true;
  industries = industry;
  areas = area;
  cities = city;
  numbers = number_employee;
  constructor(private fb: FormBuilder, private auth: AuthService) {
    this.buildForm();
  }
  save() {
    if (this.profileForm.valid) {
      console.log(this.profileForm.value);
    }
  }
  cancel() {
    this.auth.router.navigate(['../']);
  }
  private buildForm(): void {
    this.profileForm = this.fb.group({
      first_name: ['', [Validators.required]],
      last_name: ['', [Validators.required]],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(8),
          Validators.maxLength(20),
        ],
      ],
      image: [''], 
      bio: ['', [Validators.maxLength(60)]],
      industry: [''],
      area: [''],
      city: [''],
      number: [''],
    });
  }
  getControl(control): FormControl {
    return this.profileForm.get(control) as FormControl;
  }
}
