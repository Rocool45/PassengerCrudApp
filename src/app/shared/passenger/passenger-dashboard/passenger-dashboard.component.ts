import { Component, OnInit } from '@angular/core';
import { Ipassenger } from '../../model/passenger';
import { PassengerService } from '../../service/passenger.service';

@Component({
  selector: 'app-passenger-dashboard',
  templateUrl: './passenger-dashboard.component.html',
  styleUrls: ['./passenger-dashboard.component.scss']
})
export class PassengerDashboardComponent implements OnInit {
  passengerArr:Array<Ipassenger> = []
    checkInCount !:number;
  constructor(
    private _passengerService : PassengerService
  ) { }

  ngOnInit(): void {
        this.getPassData()
        this.checkinc()
  }


  getPassData(){
            this._passengerService.fetchAllpass()
        .subscribe({
          next:res=>{
            this.passengerArr = res
          }
        })
  }
  checkinc(){
        this.checkInCount =  this.passengerArr.filter(p=>p.checkedIn).length
   
  }

  getRemoveFlag(flag:boolean){
      if(flag){
        this.checkinc()
      }
  }
}
