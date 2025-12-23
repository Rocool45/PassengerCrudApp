import { Component, OnInit } from '@angular/core';
import { PassengerService } from '../../service/passenger.service';

@Component({
  selector: 'app-pass-count',
  templateUrl: './pass-count.component.html',
  styleUrls: ['./pass-count.component.scss']
})
export class PassCountComponent implements OnInit {
  constructor(
    private _passengerService :PassengerService
  ) { }

  ngOnInit(): void {
  }


}
