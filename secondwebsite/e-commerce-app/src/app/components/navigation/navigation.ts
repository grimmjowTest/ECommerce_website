import { Component, OnInit } from '@angular/core';
import { ProductCategory } from '../../classes/product-category';
import { ProductCategoryService } from '../../services/product-category-service';
import { CartService } from '../../services/cart-service';
import { AuthService } from '@auth0/auth0-angular';

@Component({
  selector: 'navigation',
  standalone: false,
  templateUrl: './navigation.html',
  styleUrl: './navigation.css'
})
export class Navigation implements OnInit {

    public productCategories: ProductCategory[] = [];

    constructor(public productCategoryService: ProductCategoryService,
                public cartService: CartService) { }

    ngOnInit(): void {
        this.getProductCategories();
    }

    getProductCategories(): void {
        this.productCategoryService.getProductCategoryList().subscribe(
            data => {
                this.productCategories = data;
            }
        );
    }
}
