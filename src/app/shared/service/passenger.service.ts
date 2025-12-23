import { Injectable } from '@angular/core';
import { Ipassenger } from '../model/passenger';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {
      passengerArray:Array<Ipassenger>=[
    {
      id: 1,
      fullname: 'Stephen',
      checkedIn: true,
      checkInDate: 1490742000000,
      children: null
    },
    {
      id: 2,
      fullname: 'Rose',
      checkedIn: false,
      checkInDate: null,
      children: [
        { name: 'Ted', age: 12 },
        { name: 'Chloe', age: 7 }
      ]
    },
    {
      id: 3,
      fullname: 'James',
      checkedIn: true,
      checkInDate: 1491606000000,
      children: null
    },
    {
      id: 4,
      fullname: 'Louise',
      checkedIn: true,
      checkInDate: 1488412800000,
      children: [{ name: 'Jessica', age: 1 }]
    },
    {
      id: 5,
      fullname: 'Tina',
      checkedIn: false,
      checkInDate: null,
      children: null
    }
  ]
  constructor() { }

  fetchAllpass():Observable<Array<Ipassenger>>{
      return of(this.passengerArray)
  }

  updatepass(passObj:Ipassenger):Observable<Ipassenger>{
    let getIndex = this.passengerArray.findIndex(p=>p.id===passObj.id)
    this.passengerArray[getIndex] = passObj
    return of(passObj)
  }

  removePass(id:number):Observable<number>{
      let getIndex = this.passengerArray.findIndex(p=>p.id===id)
      this.passengerArray.splice(getIndex,1)
      return of(id)
  }
}
