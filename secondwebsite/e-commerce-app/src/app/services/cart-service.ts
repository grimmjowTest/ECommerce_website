import { Injectable, signal, WritableSignal } from '@angular/core';
import { Product } from '../classes/product';
import { CartItem } from '../classes/cart-item';

@Injectable({
  providedIn: 'root'
})
export class CartService {
    
    //public cartItems: CartItem[] = [];
    public cartItems = signal<CartItem[]>([]);
    /* 
    it's the same thing as: 
    public cartItems: WritableSignal<CartItem[]> = signal<CartItem[]>([]); 
    */
   
    addToCart (product: Product): void {
        //this.cartItems.push({product, quantity: 1});

        // the same as below, but it's not recommended
        // for (let item of this.cartItems().entries()) {
        //     if (item[1].product == product) {
        //         console.log(`${product.name} was updated before`);

        //         let newCartItems: CartItem[] = this.cartItems();
        //         newCartItems.at(item[0])!.quantity = newCartItems.at(item[0])?.quantity! + 1;

        //         this.cartItems.update(list => newCartItems);
        //         return;
        //     }
        // }

        let found: boolean = false;

        for (let item of this.cartItems()) {
            if (item.product.id === product.id) {
                found = true;
                break;
            }
        }

        if (found) {
            this.cartItems.update(list => list.map(item => item.product.id === product.id ? {...item, quantity: item.quantity + 1} : item));
        } else {
            this.cartItems.update(list => [...list, {product, quantity: 1}]);
        }
    }

    getTotalProducts (): number {
        let total: number = 0;
        this.cartItems().forEach(item => {
            total += item.quantity;
        });
        return total;
    }

}
