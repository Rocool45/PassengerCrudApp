import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {

  constructor(private _matDialog : MatDialogRef<GetConfirmComponent>,
     @Inject(MAT_DIALOG_DATA)  public data : { message:string}
  ) { 
    
  }

  ngOnInit(): void {
    
  }


  onclose(flag:boolean){
      this._matDialog.close(flag)
  }

}
