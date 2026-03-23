import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product-service';
import { Product } from '../../classes/product';
import { ActivatedRoute, Router } from '@angular/router';
import { Utils } from '../../utils/utils';


@Component({
  selector: 'product-detail',
  standalone: false,
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css'
})
export class ProductDetail implements OnInit {
    public product!: Product;
    public imagesBasePath: string = Utils.imagesBasePath;
    public addToCartButtonClicked: boolean = false;
    
    constructor (public productService: ProductService,
                 public route: ActivatedRoute) { }

    ngOnInit(): void {
        this.route.paramMap.subscribe(data => {
            this.listProduct();
        });
    }

    listProduct(): void {
        if (this.route.snapshot.paramMap.has('id')) {
            const productId = +this.route.snapshot.paramMap.get('id')!;
            this.productService.getProductById(productId).subscribe(data => {
                this.product = data;
                console.log(data);
            });
        }
    }
}
