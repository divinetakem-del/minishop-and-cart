import { computed, Injectable, signal } from '@angular/core';
import { Product } from '../products/product';

export interface CartItem {
  product: Product;
  quantity: number;
}

const STORAGE_KEY = 'minishop_cart_v1';

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private readonly itemsSignal = signal<CartItem[]>(this.loadFromStorage());

  readonly items = this.itemsSignal.asReadonly();
  readonly totalItems = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.quantity, 0)
  );
  readonly totalPrice = computed(() =>
    this.itemsSignal().reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );

  add(product: Product): void {
    this.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      if (existing) {
        return items.map((item) =>
          item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...items, { product, quantity: 1 }];
    });
  }

  remove(productId: number): void {
    this.update((items) => items.filter((item) => item.product.id !== productId));
  }

  setQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.remove(productId);
      return;
    }
    this.update((items) =>
      items.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  }

  clear(): void {
    this.update(() => []);
  }

  private update(updater: (items: CartItem[]) => CartItem[]): void {
    const next = updater(this.itemsSignal());
    this.itemsSignal.set(next);
    this.saveToStorage(next);
  }

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(items: CartItem[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota/private-mode errors
    }
  }
}