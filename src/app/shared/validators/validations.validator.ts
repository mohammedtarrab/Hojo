import {
  AbstractControl,
  UntypedFormControl,
  UntypedFormGroup,
} from '@angular/forms';

export class Validation {
  static minlength(c: UntypedFormControl) {
    if (!c) return null;
    if (c.value.trim() && c.value.length < 10) return { min: true };
    return null;
  }
  static maxlength(c: UntypedFormControl) {
    if (!c) return null;
    if (c.value.trim() && c.value.length > 40) return { max: true };
    return null;
  }
  static maxlengthConfirmPasswrod(c: UntypedFormControl) {
    if (!c) return null;
    if (c.value.trim() && c.value.length > 20)
      return { maxPasswordConfirm: true };
    return null;
  }
  static minlengthConfirmPasswrod(c: UntypedFormControl) {
    if (!c) return null;
    if (c.value.trim() && c.value.length < 8)
      return { minPasswordConfirm: true };
    return null;
  }
  static maxlengthfield(c: UntypedFormControl) {
    if (!c) return null;
    if (c.value && c.value.length > 60) return { maxlengthfield: true };
    return null;
  }
}
