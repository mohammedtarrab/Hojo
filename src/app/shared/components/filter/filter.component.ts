import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, UntypedFormGroup } from '@angular/forms';

@Component({
  selector: 'app-filter',
  templateUrl: './filter.component.html',
  styleUrls: ['./filter.component.scss'],
})
export class FilterComponent implements OnInit {
  @Input('fieldsRow1') fields1: any;
  @Input('fieldsRow2') fields2: any;
  @Input('accessTranslation') accessTranslation: any;
  @Input('outer') outer = false;
  @Input('endPoint') endPoint: any;
  @Input('metaData') metaData: any;
  public filterGroup1: UntypedFormGroup;
  public filterGroup2: UntypedFormGroup;
  page = 1;
  moreFilter = false;

  constructor(private fb: FormBuilder) {}

  public get getKeys1() {
    return Object.keys(this.fields1 || {});
  }

  public get getKeys2() {
    return Object.keys(this.fields2 || {});
  }

  ngOnInit(): void {
    this.initializeForm();
  }

  initializeForm() {
    this.filterGroup1 = this.fb.group({});
    this.filterGroup2 = this.fb.group({});

    if (this.fields1) {
      Object.keys(this.fields1).forEach((key) => {
        this.filterGroup1.addControl(
          this.fields1[key].control,
          this.fb.control('')
        );
      });
    }

    if (this.fields2) {
      Object.keys(this.fields2).forEach((key) => {
        this.filterGroup2.addControl(
          this.fields2[key].control,
          this.fb.control('')
        );
      });
    }
  }

  filter() {
    console.log(this.filterGroup1.value);
    console.log(this.filterGroup2.value);
  }
}
