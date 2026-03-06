import { Component, OnInit } from '@angular/core';
import { IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonItem, IonThumbnail, IonLabel, IonApp, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent, IonMenuToggle, IonIcon, IonRouterOutlet, IonButtons, IonMenuButton } from "@ionic/angular/standalone";

@Component({
  selector: 'app-breakfast',
  templateUrl: './breakfast.component.html',
  styleUrls: ['./breakfast.component.scss'],
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonList, IonItem, IonThumbnail, IonLabel, IonHeader, IonToolbar, IonTitle, IonButtons, IonMenuButton, IonIcon],
})
export class BreakfastComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
