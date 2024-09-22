import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
} from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-error-viewer',
  templateUrl: './error-viewer.component.html',
  styleUrls: ['./error-viewer.component.scss'],
})
export class ErrorViewerComponent implements OnInit {
  validationTranslation = availableRoutes.validation;
  @Input('control') control: AbstractControl | any;
  @Input('maxLength') maxLength: number;
  @Input('minLength') minLength: number;
  @Input('equal') equal: number;
  constructor() {}
  ngOnInit(): void {
    console.log('Error Control = ', this.control.error);
  }
}
