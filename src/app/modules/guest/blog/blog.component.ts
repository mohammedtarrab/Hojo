import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  UntypedFormControl,
  UntypedFormGroup,
} from '@angular/forms';

@Component({
  selector: 'app-blog',
  templateUrl: './blog.component.html',
  styleUrls: ['./blog.component.scss'],
})
export class BlogComponent implements OnInit {
  blogFliterGroup: UntypedFormGroup;
  paginationConfig = { current_page: 1, last_page: 10 };
  constructor(private fb: FormBuilder) {}
  ngOnInit(): void {
    this.buildFormGroup();
  }
  // Dummy topics for dropdown, you can fetch these dynamically
  topics: string[] = ['Technology', 'Interviews', 'Industry News', 'Resources'];
  buildFormGroup() {
    this.blogFliterGroup = this.fb.group({
      topic: [''],
      search_query: [''],
    });
  }
  onSearch() {
    console.log(this.blogFliterGroup.value);
    // You can add your search logic here
  }
}
