import { Component } from '@angular/core';
import {conServiceService, WebAPITab} from 'conservice';//lol
import { Router } from '@angular/router'; 
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-select-all',
  imports: [],
  templateUrl: './select-all.component.html',
  styleUrl: './select-all.component.css'
})
export class SelectAllComponent {
  Getdata: WebAPITab[]=[];
  constructor(public details:conServiceService,private router :Router){
    ngOnInit(): void(){
      this.GetAllDetails();
    }
    GetAllDetails():void{
      this.details.getallwebapitabs().subscribe((resp: any)=>{
        this.Getdata = resp;
      });
    }
  }
}
