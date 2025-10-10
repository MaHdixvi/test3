// home.component.ts
import { CommonModule, DatePipe } from '@angular/common';
import {
  Component,
  DoCheck,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  QueryList,
  ViewChild,
  ViewChildren,
  ContentChild,
  ContentChildren,
  AfterContentInit,
  AfterContentChecked,
} from '@angular/core';
export interface Person {
  name: string;
  lastname: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements DoCheck,AfterContentInit,AfterContentChecked {
  @Input() data: any;
  @Output() senddata = new EventEmitter<Person[]>();

  // ViewChild and ViewChildren
  @ViewChild('highlightElement') highlightElement!: ElementRef;
  @ViewChildren('listItem') listItems!: QueryList<ElementRef>;

  // ContentChild and ContentChildren
  @ContentChild('header') header!: ElementRef<any>;
  @ContentChildren('paraghraps')
  List!: QueryList<ElementRef<any>>;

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
  obj: Person[] = [
    { name: 'amir', lastname: 'mohammadi' },
    { name: 'ali', lastname: 'hosseini' },
  ];

  constructor() {
    setInterval(() => {
      this.date = new Date();
    }, 1000);
  }
  ngAfterContentInit(): void {
    console.log('HomeComponent: ngDoCheck triggered');
    // مثال استفاده از ViewChild
    if (this.highlightElement) {
      this.highlightElement.nativeElement.style.backgroundColor = this.textColor
        ? '#ffeb3b'
        : '#fff';
    }
    // مثال استفاده از ViewChildren
    this.listItems?.forEach((item, index) => {
      item.nativeElement.style.color = index % 2 === 0 ? '#3b82f6' : '#10b981';
    });
    // مثال استفاده از ContentChild
    if (this.header) {
      console.log(this.header.nativeElement);
    }
    // مثال استفاده از ContentChildren
    this.List?.forEach((p, index) => {
      console.log(
        `ContentChildren component ${index + 1}:`,
        p.nativeElement
      );
    });
  }
  ngAfterContentChecked(): void {
    
  }

  ngDoCheck(): void {
   console.log('something changed')
  }

  changeColor() {
    this.textColor = !this.textColor;
    this.senddata.emit(this.obj);
  }

  toggleContent() {
    this.showContent = !this.showContent;
  }
}
