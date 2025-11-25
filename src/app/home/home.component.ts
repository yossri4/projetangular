import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  title:string="welcome 4SE1";
  product:any=[
    {name:"iphone 15", price : 1500 , quantity : 10 , nblike :0 },
    {name:"iphone 16", price : 2500 , quantity : 5 , nblike :0 },
    {name:"iphone 17", price : 4500 , quantity : 2 , nblike :0 }
  ]
save():void{
  alert("hello from save method");
}
nbrlike(p:any):void{
  p.nblike++;
}
nbr_like(p:any):void{
  p.nblike--;
}
quant(p:any):void{
  p.quantity--;
}

color = "red" ;
namefilter:string="";
}
