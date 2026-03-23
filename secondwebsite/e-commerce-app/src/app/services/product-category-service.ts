import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ProductCategory } from '../classes/product-category';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductCategoryService {

    private baseUrl: string = "http://localhost:8080/api/productCategories";

    constructor(private httpClient: HttpClient) { }

    getProductCategoryList(): Observable<ProductCategory[]> {
        return this.httpClient.get<GetProductCategoryResponse>(this.baseUrl).pipe(map(r => r._embedded.productCategories));
    }
  
}

interface GetProductCategoryResponse {
    _embedded: {
        productCategories: ProductCategory[];
    }
}