import { Component, OnInit } from '@angular/core';
import { IonLabel, IonThumbnail, IonItem, IonList, IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, IonButton, IonMenu, IonContent, IonButtons, IonTitle, IonHeader, IonToolbar, IonMenuButton } from "@ionic/angular/standalone";

@Component({
  selector: 'app-dinner',
  templateUrl: './dinner.component.html',
  styleUrls: ['./dinner.component.scss'],
  imports: [IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, IonButton, IonMenu, IonContent, IonButtons, IonTitle, IonHeader, IonToolbar, IonMenuButton],
})
export class DinnerComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
