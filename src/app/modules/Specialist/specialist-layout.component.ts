import { Component, inject, Inject, OnInit } from '@angular/core';
import { GuestService } from '../guest/services/guest-service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../auth/services/auth.service';
// import { ColDef } from 'ag-grid-community';

@Component({
  selector: 'app-specialist-layout',
  templateUrl: './specialist-layout.component.html',
  styleUrls: ['./specialist-layout.component.scss'],
})
export class SpecialistLayoutComponent implements OnInit {
  private auth = inject(AuthService);
  usreType: string;
  ngOnInit(): void {
    // this.auth.user.subscribe((user) => {
    //   this.usreType = user.user_type.lo;
    // });
  }
  // columnDefs:ColDef[] = [
  //   { field: 'make' },
  //   { field: 'model' },
  //   { field: 'price' }
  // ];

  // rowData = [
  //   { make: 'Toyota', model: 'Celica', price: 35000 },
  //   { make: 'Ford', model: 'Mondeo', price: 32000 },
  //   { make: 'Porsche', model: 'Boxster', price: 72000 }
  // ];

  // defaultColDef = {
  //   sortable: true,
  //   filter: true
  // };
}
