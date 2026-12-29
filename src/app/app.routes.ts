import { Routes } from '@angular/router';
import { ProductList } from './products/product-list/product-list';
import { ProductDetail } from './products/product-detail/product-detail';
import { CartPage } from './cart/cart-page/cart-page';
import { NotFound } from './shared/not-found/not-found';

export const routes: Routes = [
  { path: '', component: ProductList },
  { path: 'products/:id', component: ProductDetail },
  { path: 'cart', component: CartPage },
  { path: '**', component: NotFound },
];