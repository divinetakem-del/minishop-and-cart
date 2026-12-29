import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { API_URL } from '../api';
import { Product, ProductCategory, ProductsResponse } from './product';

export type PriceSortOrder = 'asc' | 'desc';

@Injectable({
  providedIn: 'root',
})
export class ProductsApi {
  private readonly http = inject(HttpClient);

  readonly products = signal<Product[]>([]);
  readonly total = signal<number>(0);
  readonly categories = signal<ProductCategory[]>([]);
  readonly selectedProduct = signal<Product | null>(null);
  readonly loading = signal<boolean>(false);
  readonly error = signal<string | null>(null);

  loadProducts(limit = 20, skip = 0, sortOrder?: PriceSortOrder): void {
    let params = new HttpParams()
      .set('limit', String(limit))
      .set('skip', String(skip));

    if (sortOrder) {
      params = params.set('sortBy', 'price').set('order', sortOrder);
    }

    this.fetchProducts(`${API_URL}/products`, params);
  }

  searchProducts(query: string, limit = 20, skip = 0): void {
    const trimmed = query.trim();
    if (!trimmed) {
      this.loadProducts(limit, skip);
      return;
    }

    const params = new HttpParams()
      .set('q', trimmed)
      .set('limit', String(limit))
      .set('skip', String(skip));

    this.fetchProducts(`${API_URL}/products/search`, params);
  }

  loadProductsByCategory(slug: string, limit = 20, skip = 0): void {
    const params = new HttpParams()
      .set('limit', String(limit))
      .set('skip', String(skip));

    this.fetchProducts(
      `${API_URL}/products/category/${encodeURIComponent(slug)}`,
      params
    );
  }

  loadCategories(): void {
    this.http.get<ProductCategory[]>(`${API_URL}/products/categories`).subscribe({
      next: (list) => this.categories.set(list),
      error: () => {
        // Keep catalog usable even if categories fail to load
      },
    });
  }

  loadProductById(id: number): void {
    this.loading.set(true);
    this.error.set(null);
    this.selectedProduct.set(null);

    this.http.get<Product>(`${API_URL}/products/${id}`).subscribe({
      next: (product) => {
        this.selectedProduct.set(product);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Could not load product details.');
        this.loading.set(false);
      },
    });
  }

  private fetchProducts(url: string, params: HttpParams): void {
    this.loading.set(true);
    this.error.set(null);

    this.http.get<ProductsResponse>(url, { params }).subscribe({
      next: (res) => {
        this.products.set(res.products);
        this.total.set(res.total);
        this.loading.set(false);
      },
      error: () => {
        this.products.set([]);
        this.total.set(0);
        this.error.set('Could not load products from DummyJSON.');
        this.loading.set(false);
      },
    });
  }
}