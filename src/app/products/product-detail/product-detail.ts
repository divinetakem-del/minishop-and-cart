import { Component, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart } from '../../cart/cart';
import { ErrorMessage } from '../../shared/error-message/error-message';
import { FcfaPipe } from '../../shared/fcfa.pipe';
import { Loading } from '../../shared/loading/loading';
import { ProductsApi } from '../products-api';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, Loading, ErrorMessage, FcfaPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.css',
})
export class ProductDetail {
  protected readonly api = inject(ProductsApi);
  private readonly cart = inject(Cart);

  readonly id = input<string>();

  constructor() {
    effect(() => {
      const numericId = Number(this.id());
      if (Number.isFinite(numericId) && numericId > 0) {
        this.api.loadProductById(numericId);
      }
    });
  }

  addCurrentToCart(): void {
    const product = this.api.selectedProduct();
    if (product) {
      this.cart.add(product);
    }
  }
}