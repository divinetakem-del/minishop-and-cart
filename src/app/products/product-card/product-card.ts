import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FcfaPipe } from '../../shared/fcfa.pipe';
import { Product } from '../product';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink, FcfaPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly addToCart = output<Product>();

  onAdd(): void {
    this.addToCart.emit(this.product());
  }
}