import { FormBuilder, FormGroup, Validators } from '@angular/forms';

// Custom validator function
export function passwordMatchValidator(formGroup: FormGroup) {
  
  const password = formGroup.get('password') ? formGroup.get('password') : formGroup.get('new_password');
  const passwordConfirmation = formGroup.get('password_confirmation');
  if (passwordConfirmation === undefined || passwordConfirmation === null)
    return null;
  if (
    passwordConfirmation.value === '' ||
    passwordConfirmation.value.length < 8 ||
    passwordConfirmation.value.length > 20
  )
    return null;

  if (
    password &&
    passwordConfirmation &&
    password.value !== passwordConfirmation.value
  ) {
    passwordConfirmation.setErrors({ notMatching: true });
  } else {
    if (
      password &&
      password.value === passwordConfirmation.value &&
      password.value.length === passwordConfirmation.value.length
    ) {
      console.log(password.value);
      console.log(passwordConfirmation.value);
      console.log(
        password &&
          password.value === passwordConfirmation.value &&
          password.value.length === passwordConfirmation.value.length
      );
      passwordConfirmation.setErrors(null);
    } else {
      console.log('Error');
      console.log(password?.value);
      console.log(passwordConfirmation.value);

      passwordConfirmation.setErrors({ notMatching: true });
    }
  }
  return null; // The form group itself doesn't have an error; it's handled at the control level
}
