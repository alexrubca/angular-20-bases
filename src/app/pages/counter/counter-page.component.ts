import { Component, signal } from "@angular/core";
@Component({
  templateUrl: './counter-page.component.html',
  styles: [
    `
      button {
        color: #61dafb;
        padding: 0.5rem 1rem;
        margin-right: 0.5rem;
        font-size: 1.2rem;
      }
    `
  ]
})
export class CounterPageComponent {
  counter = 10;
  counterSignal = signal(10);

  increaseBy(value: number) {
    this.counter += value;
    this.counterSignal.update(current => current + value);
  }
  resetCounter() {
    this.counter = 0;
    this.counterSignal.set(0);
  }
}
