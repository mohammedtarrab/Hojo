import { Component } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss'],
})
export class HomePageComponent {
  accessTranslation = availableRoutes.layout;
}
