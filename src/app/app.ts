import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CounterComponent } from './c2/c2';
import { CartComponent  } from './cart/cart';
import { Theme } from './theme/theme';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CartComponent],
  template: `
    <h1>App Component</h1>
    <app-cart></app-cart>
  `
})
export class App {}

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet],
//   templateUrl: './app.html',
//   styleUrl: './app.scss'
// })
// export class App {
//   c2
//   protected readonly title = signal('my-modern-app');
// }
