import {
  Component,
  EventEmitter,
  Inject,
  Output,
  ViewChild,
} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { TranslateService } from '@ngx-translate/core';
import { AdminService } from '../../../admin-service.service';

@Component({
  selector: 'app-accepte',
  templateUrl: './accepte.component.html',
  styleUrls: ['./accepte.component.scss'],
})
export class AccepteComponent {
  text = 'are-you-sure-you-want-to-accept';
  @Output() eventEmitter: EventEmitter<boolean> = new EventEmitter<boolean>();

  @ViewChild('dialogContainer') dialogContainer: HTMLElement;

  constructor(
    private translate: TranslateService,
    private service: AdminService,
    private dialog: MatDialog,
    private dialogRef: MatDialogRef<AccepteComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  closeDialog() {
    this.dialogRef ? this.dialogRef.close() : this.dialog.closeAll();
  }

  ngOnInit(): void {}
  accept() {
    if (this.data.myParam !== 3) {
      this.service.acceptUser(this.data.id).subscribe(() => {
        this.dialogRef.close(true);
      });
    } else {
      this.service.publishArticle(this.data.id).subscribe((res) => {
        this.dialogRef.close(true);
      });
    }
  }
  onCancel() {
    this.dialogRef.close(false);
  }

  // getDynamicTranslation(): string {
  //   if (!this.data.email) return '';

  //   const translationKey = `admin.as-a-${this.data.email}-user`;
  //   let translatedText = '';

  //   // Fetch the translation
  //   this.translate.get(translationKey).subscribe((res: string) => {
  //     translatedText = res;
  //   });

  //   return translatedText;
  // }
}
