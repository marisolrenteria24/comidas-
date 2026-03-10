import { Component, OnInit } from '@angular/core';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonItem, IonThumbnail, IonLabel, IonMenu, IonButton, IonContent, IonTitle, IonMenuButton, IonButtons, IonToolbar, IonHeader } from "@ionic/angular/standalone";

@Component({
  selector: 'app-breakfast',
  templateUrl: './breakfast.component.html',
  styleUrls: ['./breakfast.component.scss'],
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonMenu, IonButton, IonContent, IonTitle, IonMenuButton, IonButtons, IonToolbar, IonHeader],
})
export class BreakfastComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
