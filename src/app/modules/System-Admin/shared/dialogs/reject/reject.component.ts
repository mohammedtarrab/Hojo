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
  selector: 'app-reject',
  templateUrl: './reject.component.html',
  styleUrls: ['./reject.component.scss'],
})
export class RejectComponent {
  text = 'are-you-sure-you-want-to-reject';
  @Output() eventEmitter: EventEmitter<boolean> = new EventEmitter<boolean>();

  @ViewChild('dialogContainer') dialogContainer: HTMLElement;

  constructor(
    private translate: TranslateService,
    private service: AdminService,
    private dialog: MatDialog,
    private dialogRef: MatDialogRef<RejectComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  closeDialog() {
    this.dialogRef ? this.dialogRef.close() : this.dialog.closeAll();
  }

  ngOnInit(): void {}
  reject() {
    if (this.data.email !== 'article')
      this.service.rejectUser(this.data.id).subscribe(() => {
        this.dialogRef.close(true);
      });
    else
      this.service.rejectArticle(this.data.id).subscribe(() => {
        this.dialogRef.close(true);
      });
  }
  onCancel() {
    this.dialogRef.close(false);
  }
}
