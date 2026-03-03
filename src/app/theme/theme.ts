// import { Component, signal, effect } from '@angular/core';

// @Component({
//   selector: 'app-theme',
//   standalone: true,
//   imports: [],
//   templateUrl: './theme.html',
//   styleUrl: './theme.scss',
// })
// export class Theme {
//   isDark =signal(localStorage.getItem("theme") === "dark");

//   constructor() {
//     effect(() => {
//       const mode = this.isDark() ? "dark" : "light";
//       document.body.className = mode;
//       localStorage.setItem("theme", mode);
//     });
//   }

//   toggle() {
//     this.isDark.update((v) => !v);
//   }
// }


import { Component, signal, effect } from '@angular/core';

@Component({
  selector: 'app-theme',
  standalone: true,
  imports: [],
  templateUrl: './theme.html',
  styleUrls: ['./theme.scss'],
})
export class Theme {
  // Initialize as false first
  isDark = signal(false);

  constructor() {
    // Only access localStorage in the browser
    if (typeof window !== 'undefined') {
      this.isDark.set(localStorage.getItem('theme') === 'dark');

      effect(() => {
        const mode = this.isDark() ? 'dark' : 'light';
        document.body.className = mode;
        localStorage.setItem('theme', mode);
      });
    }
  }

  toggle() {
    // Only update if running in browser
    if (typeof window !== 'undefined') {
      this.isDark.update(v => !v);
    }
  }
}