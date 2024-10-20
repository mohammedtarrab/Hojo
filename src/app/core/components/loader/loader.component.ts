import { Component } from '@angular/core';
import { Subscription } from 'rxjs';
import { delay } from 'rxjs/operators';
import { LoaderService } from '../../services/spinner-loading';
import { AnimationOptions } from 'ngx-lottie';
@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.scss']
})
export class LoaderComponent {
  private loadSubscription: Subscription;
  public opened: boolean = false;

  public loaderSvg: AnimationOptions = {
    path: '../../../../../assets/icons/json/2.json',
  };

  constructor(private loaderService: LoaderService) {}
  ngOnInit(): void {
    this.loadSubscription = this.loaderService.isLoading.pipe(delay(0)).subscribe(value => {
      console.log('hi gyes');
      console.log(value);
      this.opened = value;
    });
  }
  ngOnDestroy(): void {
    this.loadSubscription.unsubscribe();
  }
}
