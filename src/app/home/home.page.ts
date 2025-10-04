import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { getDatabase, ref, child, get } from 'firebase/database';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule], // ✅ Needed for Ionic + *ngFor
})
export class HomePage implements OnInit {
  devices: any[] = [];

  constructor() {}

  ngOnInit() {
    console.log('ngOnInit is running ✅');

    const dbRef = ref(getDatabase());

    get(child(dbRef, 'devices')).then((snapshot) => {
      console.log('Snapshot received:', snapshot.val()); // ✅ Debug line
      if (snapshot.exists()) {
        const data = snapshot.val();
        this.devices = Object.entries(data).map(([id, details]: any) => ({
          id,
          ...details
        }));
        console.log('Parsed devices:', this.devices); // ✅ Debug line
      } else {
        console.log('No data available at path: devices ❌');
      }
    }).catch((error) => {
      console.error('Firebase error:', error);
    });
  }
}
