import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./shared/layout/header/header.component";
import { FooterComponent } from "./shared/layout/footer/footer.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit,AfterViewInit {
  title = 'test2';
  url!:string;
  constructor(private router:Router){

  }
  ngAfterViewInit(): void {
    this.url = this.router.url;
    console.log(this.url); 
     }
  ngOnInit(): void {
    this.url = this.router.url;
    console.log(this.url);  
  }

}
