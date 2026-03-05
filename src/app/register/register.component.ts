import { Component, OnInit } from '@angular/core';
import { IonInput, IonButton } from "@ionic/angular/standalone";

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
  imports: [IonInput, IonButton],
})
export class RegisterComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
