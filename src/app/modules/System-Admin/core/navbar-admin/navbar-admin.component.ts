import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';

@Component({
  selector: 'app-navbar-admin',
  templateUrl: './navbar-admin.component.html',
  styleUrls: ['./navbar-admin.component.scss'],
})
export class NavbarAdminComponent implements OnInit {
  @Output() toggleLanguage = new EventEmitter();
  @Input('drawer') drawer;
  @ViewChild('editArrival') editArrival;
  constructor() {}
  ngOnInit(): void {}
}
