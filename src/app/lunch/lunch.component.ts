import { Component, OnInit } from '@angular/core';
import { IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonMenu, IonButton, IonContent, IonTitle, IonMenuButton, IonButtons, IonToolbar, IonHeader } from "@ionic/angular/standalone";

@Component({
  selector: 'app-lunch',
  templateUrl: './lunch.component.html',
  styleUrls: ['./lunch.component.scss'],
  imports: [ IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent,   IonMenu, IonButton, IonContent, IonTitle, IonMenuButton, IonButtons, IonToolbar, IonHeader],
})
export class LunchComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
