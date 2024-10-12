import { Injectable } from '@angular/core';
import { Resolve } from '@angular/router';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BlogResolver implements Resolve<any> {
  resolve(): Observable<any> {
    const data = { param: 'someValue' }; // Set your param here
    return of(data);
  }
}
