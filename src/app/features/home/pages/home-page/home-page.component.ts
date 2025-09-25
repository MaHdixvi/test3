import { Component, DoCheck, OnInit } from '@angular/core';
import { HomeComponent, Person } from "../../components/home/home.component";
import { Route, Router } from '@angular/router';

@Component({
  selector: 'app-home-page',
  imports: [HomeComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css',
})
export class HomePageComponent implements OnInit,DoCheck {
  pname!: string;
  constructor(){
  }
  ngDoCheck(): void {
    console.log("hello")
  }
  ngOnInit(): void {
  this.pname='mahdi'
  console.log("changed name to mahdi")
  }

  whoismychild(data: Person[]) {
    this.pname = data[0].name;
  }
}
