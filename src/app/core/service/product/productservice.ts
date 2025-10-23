import { Injectable } from '@angular/core';
import { CreateProduct, Product } from '../../model/product.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  constructor(private http: HttpClient) {}
  createproduct(product: CreateProduct): Observable<any> {
    return this.http.post<CreateProduct>(
      'http://localhost:3000/product',
      product
    );
  }
  getproducts(): Observable<any> {
    return this.http.get<Product[]>('http://localhost:3000/product');
  }
  deleteproduct(id:string):Observable<any> {
    return this.http.delete(`http://localhost:3000/product/${id}`);
  }
}
