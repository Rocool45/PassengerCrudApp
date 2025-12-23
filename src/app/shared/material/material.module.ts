import { NgModule } from "@angular/core";
import { FormsModule } from "@angular/forms";
import {MatIconModule} from '@angular/material/icon';
import {MatButtonModule} from '@angular/material/button';
import {MatDialogModule} from '@angular/material/dialog';
import {MatCardModule} from '@angular/material/card';
import {MatSnackBarModule} from '@angular/material/snack-bar'
const matArr = [MatSnackBarModule,FormsModule,MatIconModule,MatButtonModule,MatDialogModule,MatCardModule]
@NgModule({
    imports:[...matArr],
    exports:[...matArr]
})
export class MaterialModule{

}