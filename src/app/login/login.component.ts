import { Component, OnInit } from '@angular/core';
import { IonButton, IonInput } from "@ionic/angular/standalone";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
  imports: [IonButton, IonInput],
})
export class LoginComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
