import { Component } from '@angular/core';

@Component({
  selector: 'app-without-signals',
  imports: [],
  templateUrl: './without-signals.component.html'
})
export class WithoutSignalsComponent {
  counter = 0;
  doubleCounter = this.counter * 2;
  get getDoubleCounter() {
    return this.counter * 2
  }
  incrementCount() {
    this.counter = this.counter + 1
  }
}
