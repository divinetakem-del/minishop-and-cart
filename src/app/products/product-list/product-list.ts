import { Component, inject, OnInit, signal } from '@angular/core';
import { Cart } from '../../cart/cart';
import { ErrorMessage } from '../../shared/error-message/error-message';
import { Loading } from '../../shared/loading/loading';
import { Product } from '../product';
import { ProductCard } from '../product-card/product-card';
import { PriceSortOrder, ProductsApi } from '../products-api';

@Component({
  selector: 'app-product-list',
  imports: [ProductCard, Loading, ErrorMessage],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList implements OnInit {
  protected readonly api = inject(ProductsApi);
  private readonly cart = inject(Cart);

  protected readonly searchQuery = signal('');
  protected readonly selectedCategory = signal('');
  protected readonly sortOrder = signal<string>('');

  ngOnInit(): void {
    this.api.loadCategories();
    this.api.loadProducts(20, 0);
  }

  onSearchSubmit(event: Event): void {
    event.preventDefault();
    this.selectedCategory.set('');
    this.api.searchProducts(this.searchQuery(), 20, 0);
  }

  onCategoryChange(slug: string): void {
    this.selectedCategory.set(slug);
    this.searchQuery.set('');

    if (!slug) {
      this.api.loadProducts(20, 0, this.toSortOrder());
      return;
    }
    this.api.loadProductsByCategory(slug, 20, 0);
  }

  onSortChange(order: string): void {
    this.sortOrder.set(order);
    this.api.loadProducts(20, 0, this.toSortOrder());
  }

  onAddToCart(product: Product): void {
    this.cart.add(product);
  }

  private toSortOrder(): PriceSortOrder | undefined {
    const order = this.sortOrder();
    return order === 'asc' || order === 'desc' ? order : undefined;
  }
}