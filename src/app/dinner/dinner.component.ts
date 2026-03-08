import { Component, OnInit } from '@angular/core';
import { IonLabel, IonThumbnail, IonItem, IonList, IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, IonMenu, IonIcon, IonButton, IonContent, IonTitle, IonButtons, IonMenuButton, IonToolbar, IonHeader, IonMenuToggle } from "@ionic/angular/standalone";

@Component({
  selector: 'app-dinner',
  templateUrl: './dinner.component.html',
  styleUrls: ['./dinner.component.scss'],
  imports: [IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard, IonItem, IonThumbnail, IonLabel, IonList],
})
export class DinnerComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
