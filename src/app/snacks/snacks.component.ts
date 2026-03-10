import { Component, OnInit } from '@angular/core';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonItem, IonThumbnail, IonLabel, IonMenu, IonButton, IonContent, IonTitle, IonMenuButton, IonButtons, IonToolbar, IonHeader } from "@ionic/angular/standalone";

@Component({
  selector: 'app-snacks',
  templateUrl: './snacks.component.html',
  styleUrls: ['./snacks.component.scss'],
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonMenu, IonButton, IonContent, IonTitle, IonMenuButton, IonButtons, IonToolbar, IonHeader],
})
export class SnacksComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
