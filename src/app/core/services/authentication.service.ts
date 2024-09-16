import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { IUser } from '../interfaces/user.interface';

/**
 * User Class
 * Represents a user with extended properties and methods.
 * @implements IUser
 */
export interface User {
  id: number;
  email: string;
  nameFamilyKanji: string;
  nameKatakana: string;
  nameFamilyKatakana: string;
  nameKanji: string;
  hasChangedPassword: boolean;
  need_work_instructions: 0 | 1;
  language: 'en' | 'jp';
  image: string;
  _accessToken: string;
  _permissions: string[];
  get access_token(): string;
  set access_token(x: string);
  get permissions(): string[];
  set permissions(x: string[]);
}

@Injectable({
  providedIn: 'root',
})
export class AuthenticationService {
  user = new BehaviorSubject<User | null>(null);
  logout(): void {
    console.log('Log Out');
  }
}
