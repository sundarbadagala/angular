import { Component, computed, linkedSignal, signal } from '@angular/core';

@Component({
  selector: 'app-linked-signals',
  imports: [],
  templateUrl: './linked-signals.component.html'
})
export class LinkedSignalsComponent {
  quantity = signal(1);
  price = 10;
  total1 = computed(() => this.quantity() * this.price)
  total2 = linkedSignal(() => this.quantity() * this.price)
  total3 = linkedSignal({
    source: this.quantity,
    computation: () => this.quantity() * this.price
  })
  onQuantity() {
    this.quantity.update(val => val + 1)
  }
}
