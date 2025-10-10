// home-page.component.ts
import {
  Component,
  DoCheck,
  OnInit,
  QueryList,
  ViewChildren,
  AfterContentInit,
  ContentChild,
  ContentChildren
} from '@angular/core';
import { HomeComponent, Person } from '../../components/home/home.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [HomeComponent],
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.css'],
})
export class HomePageComponent implements OnInit, DoCheck, AfterContentInit {

  @ViewChildren('home') homeViewChildren!: QueryList<HomeComponent>;

  ngAfterContentInit() {
 }
  pname: string = 'mahdi';
  inputData = { message: 'داده ارسالی از والد' };

  ngOnInit(): void {
    this.pname = 'mahdi';
    console.log('HomePageComponent: changed name to mahdi');
  }

  ngDoCheck(): void {
    console.log('HomePageComponent: ngDoCheck triggered');
  }

  whoismychild(data: Person[]) {
    this.pname = data[0].name;
    console.log('Received data from HomeComponent:', data);
  }

  toggleChildContent() {
    if (this.homeViewChildren) {
      this.homeViewChildren.forEach(homechild => homechild.toggleContent());
    }
  }
}

