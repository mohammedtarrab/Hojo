import { UntypedFormControl, ValidationErrors } from '@angular/forms';
/** Email pattern validator */
export function emailValidator(c: UntypedFormControl ):ValidationErrors | null {
  if (c.value === undefined || c.value === null) return null;
  if (c.value === '') return null;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return c.value.match(emailPattern) ? null : { email: true };
}
