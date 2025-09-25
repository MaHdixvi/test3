import { CommonModule, DatePipe } from '@angular/common';
import { Component, DoCheck, EventEmitter, Input, Output, Pipe } from '@angular/core';
export interface Person{
  name:string,
  lastname:string
}
@Component({
  selector: 'app-home',
  imports: [CommonModule, DatePipe],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent implements DoCheck {
  @Input() data: any;
  @Output() senddata =new EventEmitter<any>();
  showContent = true;
  textColor = false;
  dynamicStyle = {
    padding: '10px',
    'background-color': '#f8f9fa',
    'border-radius': '5px',
  };
  items = ['Item 1', 'Item 2', 'Item 3'];
  date!: Date;
  title: string[] = ['hello', 'my name is', 'mahdi'];
  p: number = 0.45635677;
  money: number = 20;
  obj:Person[] = [
     {
      name: "amir",
      lastname : "mohammadi",
    },
     {
      name: "amir",
      lastname : "mohammadi",
    }
  ];
  changeColor(){
    this.textColor = !this.textColor;
    this.senddata.emit(this.obj)
  }
  toggleContent() {
    this.showContent = !this.showContent;
  }

  constructor() {
    setInterval(() => {
      this.date = new Date();
    }, 1000);
  }
  ngDoCheck(): void {
    console.log('hello')
  }
}
