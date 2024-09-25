import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { availableRoutes } from 'src/app/core/constants/routes';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit {
  accessTranslation = availableRoutes.layout;
  constructor(public router: Router, private route: ActivatedRoute) {}
  ngOnInit(): void {}
  signIn() {
    this.router.navigate(['auth/sign-in']); // Changed to absolute path for testing
  }

  signUp() {
    console.log(this.router.navigate([`${availableRoutes.signUP}`]));
    this.router.navigate(['sign-up'], { relativeTo: this.route.parent }); // Use relative path from current route
  }
}
