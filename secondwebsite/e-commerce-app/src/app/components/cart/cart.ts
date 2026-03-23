import { Component, DoCheck, OnInit } from '@angular/core';
import { CartService } from '../../services/cart-service';
import { CartItem } from '../../classes/cart-item';

@Component({
  selector: 'cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css'
})
export class Cart {
    constructor(public cartService: CartService) { }

}
