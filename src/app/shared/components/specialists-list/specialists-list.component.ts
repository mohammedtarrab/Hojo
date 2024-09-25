import { Component, Input, OnInit } from '@angular/core';
export interface Specialist {
  image: string;
  name: string;
  description: string;
  location: string;
}
@Component({
  selector: 'app-specialists-list',
  templateUrl: './specialists-list.component.html',
  styleUrls: ['./specialists-list.component.scss'],
})
export class SpecialistsListComponent implements OnInit {
  @Input('specialists') specialists: Specialist[];
  @Input('accessTranslation') accessTranslation: string;
  @Input('meta') meta: string;
  @Input('home') home = true;

  constructor() {}
  ngOnInit(): void {}
}
