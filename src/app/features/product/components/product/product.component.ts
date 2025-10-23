import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { CreateProduct, Product } from '../../../../core/model/product.model';
import { ProductService } from '../../../../core/service/product/productservice';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-product',
  imports: [FormsModule, CommonModule],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css',
})
export class ProductComponent implements OnInit {
  items: Product[] = [];
  product: CreateProduct = {
    name: '',
    price: 2000,
    description: '',
  };
  constructor(private prdserv: ProductService) {}
  ngOnInit(): void {
    this.prdserv.getproducts().subscribe((x) => (this.items = [...x]));
  }

  postCreate(f: NgForm) {
    console.log(this.product);
    this.prdserv.createproduct(this.product).subscribe((x) => {
          this.items = [
            ...this.items,
            { id:x.id , ...this.product },
          ];

      console.log(x)});
  }
  deletePrd(id:string){
    this.prdserv.deleteproduct(id).subscribe(x=>console.log(x))
    this.items=this.items.filter(x=>x.id!=id)
  }
}
