import { NgModule } from "@angular/core";
import { MaterialModule } from "../material/material.module";
import { CommonModule } from "@angular/common";
import { PassengerDashboardComponent } from './passenger-dashboard/passenger-dashboard.component';
import { PassengerCardComponent } from './passenger-card/passenger-card.component';
import { PassCountComponent } from './pass-count/pass-count.component';
import { GetConfirmComponent } from './get-confirm/get-confirm.component';


@NgModule({
    declarations:[
    PassengerDashboardComponent,
   PassengerCardComponent,
   PassCountComponent,
   GetConfirmComponent,
  ],
    imports:[
        CommonModule,
        MaterialModule,
    ],
    exports:[PassengerDashboardComponent]
})
export class PassengerModule{

}