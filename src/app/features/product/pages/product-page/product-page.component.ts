import { Component } from '@angular/core';
import { ProductComponent } from "../../components/product/product.component";
import { HttpClient, HttpClientModule, HttpHandler } from '@angular/common/http';

@Component({
  selector: 'app-product-page',
  imports: [ProductComponent],
  templateUrl: './product-page.component.html',
  styleUrl: './product-page.component.css',
})
export class ProductpageComponent {

}
