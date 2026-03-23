import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Product } from '../classes/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

    private baseUrl: string = "http://localhost:8080/api/products";

    constructor(private httpClient: HttpClient) { }

    getProductById(productId: number): Observable<Product> {
        const searchUrl = `${this.baseUrl}/${productId}`;
        return this.httpClient.get<Product>(searchUrl);
    }

    getProductsByCategory(productCategoryId: number): Observable<Product[]> {
        const searchUrl = `${this.baseUrl}/search/findByCategoryId?id=${productCategoryId}`;
        return this.httpClient.get<GetProductsResponse>(searchUrl).pipe(map(r => r._embedded.products));
    }

    getProductsByName(productName: string): Observable<Product[]> {
        const searchUrl = `${this.baseUrl}/search/findByNameContaining?name=${productName}`;
        return this.httpClient.get<GetProductsResponse>(searchUrl).pipe(map(r => r._embedded.products));
    }

    getAllProducts(): Observable<Product[]> {
        return this.httpClient.get<GetProductsResponse>(this.baseUrl).pipe(map(r => r._embedded.products));
    }
}

interface GetProductsResponse {
    _embedded: {
        products: Product[];
    }
}
