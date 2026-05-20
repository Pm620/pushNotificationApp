import { Component } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent
} from '@ionic/angular/standalone';

import {
  PushNotifications,
  Token,
  PushNotificationSchema,
  ActionPerformed,
} from '@capacitor/push-notifications';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent],
})
export class HomePage {

  constructor() {
    this.initializePushNotifications();
  }

  async initializePushNotifications() {

    const permission = await PushNotifications.requestPermissions();

    if (permission.receive === 'granted') {

      await PushNotifications.register();

    } else {

      alert('Permission not granted');

    }

    PushNotifications.addListener('registration',
      (token: Token) => {

        console.log('Push registration success, token: ' + token.value);

        alert('FCM TOKEN: ' + token.value);

      }
    );

    PushNotifications.addListener('registrationError',
      (error: any) => {

        console.log('Error on registration: ' + JSON.stringify(error));

      }
    );

    PushNotifications.addListener(
      'pushNotificationReceived',
      (notification: PushNotificationSchema) => {

        console.log('Push received: ' + JSON.stringify(notification));

        alert('Notification Received');

      }
    );

    PushNotifications.addListener(
      'pushNotificationActionPerformed',
      (notification: ActionPerformed) => {

        console.log('Push action performed: ' + JSON.stringify(notification));

      }
    );
  }
}