import { Component } from '@angular/core';
import { availableRoutes } from 'src/app/core/constants/routes';
import { links } from 'src/app/modules/auth/interfaces/auth.interface';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  accessTransition = availableRoutes.layout;
  links = links;
}
