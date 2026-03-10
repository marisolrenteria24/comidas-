import { Component, OnInit } from '@angular/core';
import { IonLabel, IonThumbnail, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonList, IonItem, IonButton, IonHeader, IonToolbar, IonMenuButton, IonButtons, IonTitle, IonContent, IonMenu } from "@ionic/angular/standalone";

@Component({
  selector: 'app-lunch',
  templateUrl: './lunch.component.html',
  styleUrls: ['./lunch.component.scss'],
  imports: [IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonButton, IonHeader, IonToolbar, IonMenuButton, IonButtons, IonTitle, IonContent, IonMenu],
})
export class LunchComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
