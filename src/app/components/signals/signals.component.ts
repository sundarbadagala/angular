import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signals',
  imports: [],
  templateUrl: './signals.component.html'
})
export class SignalsComponent {
  counter = signal(0)
  list = signal(0)
  doubleCounter = computed(()=> this.counter() * 2)
  _doubleCounter = this.counter() * 2
  constructor(){
    effect(()=>console.log('count', this.counter()))
    effect(()=>console.log('list', this.list()))
  }
  incrementCount() {
    this.counter.update(val => val + 1)
  }
  incrementList() {
    this.list.update(val => val + 1)
  }

}
