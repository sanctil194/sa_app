import { Component } from '@angular/core';
import { initializeApp } from 'firebase/app';                     //  New import
import { firebaseConfig } from './firebase-config';              //  New import

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false,
})
export class AppComponent {
  constructor() {
    const app = initializeApp(firebaseConfig);                  //  Initialize Firebase here
  }
}
