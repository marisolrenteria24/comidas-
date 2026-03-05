import { Component, OnInit } from '@angular/core';
import { IonLabel, IonThumbnail, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonList, IonItem } from "@ionic/angular/standalone";

@Component({
  selector: 'app-lunch',
  templateUrl: './lunch.component.html',
  styleUrls: ['./lunch.component.scss'],
  imports: [IonLabel, IonThumbnail, IonCard, IonCardHeader, IonCardSubtitle, IonCardTitle, IonCardContent, IonList, IonItem],
})
export class LunchComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
