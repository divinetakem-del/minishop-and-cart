import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FcfaPipe } from '../../shared/fcfa.pipe';
import { Cart } from '../cart';

@Component({
  selector: 'app-cart-page',
  imports: [RouterLink, FcfaPipe],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.css',
})
export class CartPage {
  protected readonly cart = inject(Cart);
}