import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonCardSubtitle, IonList, IonItem, IonThumbnail, IonLabel, IonMenuButton, IonMenu, IonButtons, IonTab, IonTabs, IonButton, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCardContent, IonCardHeader, IonCardTitle, IonCardSubtitle, IonMenu, IonCard, IonButton, IonIcon, IonButtons, IonMenuButton],
})
export class HomePage {
  constructor() {}
}
