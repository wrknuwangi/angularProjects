import { Component, signal, computed } from '@angular/core';
import { CurrencyPipe, CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class CartComponent {
  qty =signal(1);
  price = signal(100);

  subtotal = computed(() => this.qty() * this.price());
  tax = computed(() => this.subtotal() * 0.1);
  total = computed(() => this.subtotal() * this.tax());

  add() {
    this.qty.update((q) => q + 1);
  }
}
