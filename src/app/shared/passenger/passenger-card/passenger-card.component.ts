import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { Ipassenger } from '../../model/passenger';
import { MatCardModule } from "@angular/material/card";
import { PassengerService } from '../../service/passenger.service';
import { SnackbarService } from '../../service/snackbar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-passenger-card',
  templateUrl: './passenger-card.component.html',
  styleUrls: ['./passenger-card.component.scss'],
})
export class PassengerCardComponent implements OnInit {
    @Input() passobj!: Ipassenger; 
    @ViewChild("InputRef") InputRef !: ElementRef;
    isInEditMode : boolean = false
  constructor(
    private _passService : PassengerService,
    private _snackBarService : SnackbarService,
    private _matDialogbox : MatDialog
  ) { }

  @Output() emitRemoveflag :EventEmitter<boolean> = new EventEmitter<boolean>()
  ngOnInit(): void {
  }

  Updatepass(){
    let UpPass :Ipassenger = {...this.passobj,fullname: this.InputRef.nativeElement.value}
   this._passService.updatepass(UpPass)
   .subscribe({
    next : res=>{
      console.log(res);
      this.isInEditMode = false
      this._snackBarService.openSnackBar(`this passenger is updated successfully`)
    }
   })
  }


  onRemovepass(id:number){

    let configobj =new MatDialogConfig
configobj.width ="400px";
configobj.maxHeight = "90%";
configobj.disableClose = true;
configobj.data = " are you sure, you want to remove this Passenger"
    let matDialogBox = this._matDialogbox.open(GetConfirmComponent,configobj)

    matDialogBox.afterClosed()
    .subscribe({
      next : res=>{
        if(res){
            this._passService.removePass(id)
    .subscribe({
      next:res=>{
      if( this.passobj.checkedIn){
        this.emitRemoveflag.emit(true)
      }
        this._snackBarService.openSnackBar("this Passenger is removed successfully")
      }
    })
  }} 
  })

    }
  }