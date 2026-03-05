import { Component, OnInit } from '@angular/core';
import { IonLabel, IonThumbnail, IonItem, IonList, IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard } from "@ionic/angular/standalone";

@Component({
  selector: 'app-dinner',
  templateUrl: './dinner.component.html',
  styleUrls: ['./dinner.component.scss'],
  imports: [IonLabel, IonThumbnail, IonItem, IonList, IonCardContent, IonCardSubtitle, IonCardTitle, IonCardHeader, IonCard],
})
export class DinnerComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
