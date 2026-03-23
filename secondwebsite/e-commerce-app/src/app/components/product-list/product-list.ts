import { Component, DoCheck, OnInit } from '@angular/core';
import { Product } from '../../classes/product';
import { ProductService } from '../../services/product-service';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from '../../services/cart-service';
import { Utils } from '../../utils/utils';

@Component({
  selector: 'product-list',
  standalone: false,
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductList implements OnInit {

    public products: Product[] = [];
    public currentProductCategoryId: number = 1;
    public currentProductName: string = '';
    public imagesBasePath: string = Utils.imagesBasePath;

    constructor(public productService: ProductService,
                public cartService: CartService,
                //to be able to navigate through routes
                public router: Router,
                // to have access to the current route and it's parameters
                public route: ActivatedRoute) { }

    ngOnInit(): void {
        this.route.paramMap.subscribe(data => {
            this.listProducts();
        });
    }

    listProducts(): void {
        if (this.route.snapshot.paramMap.has('id')) {
            this.currentProductCategoryId = +this.route.snapshot.paramMap.get('id')!;
            this.productService.getProductsByCategory(this.currentProductCategoryId).subscribe(
                data => {
                    this.products = data;
                }
            );
        } else if (this.route.snapshot.paramMap.has('name')) {
            this.currentProductName = this.route.snapshot.paramMap.get('name')!;
            this.productService.getProductsByName(this.currentProductName).subscribe(
                data => {
                    this.products = data;
                }
            );  
        } else {
            this.productService.getAllProducts().subscribe(
                data => {
                    this.products = data;
                }
            );
        }
    }

    search(value: string) {
        this.router.navigateByUrl(`/search/${value}`);
    }

    addToCart(product: Product) {
        this.cartService.addToCart(product);
    }
}
