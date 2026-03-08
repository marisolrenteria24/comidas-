import { Component, OnInit } from '@angular/core';
import { IonButton, IonInput, IonContent, IonCardContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle } from "@ionic/angular/standalone";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [IonButton, IonInput, IonContent, IonCardContent, IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle],
})
export class LoginComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
