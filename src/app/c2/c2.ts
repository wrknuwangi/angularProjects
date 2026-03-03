// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-c2',
//   imports: [],
//   templateUrl: './c2.html',
//   styleUrl: './c2.scss',
// })
// export class C2 {}


import { Component, signal } from "@angular/core";

@Component({
    selector: "app-c2",
    standalone: true,
    template: `<div class="card">
            <h2>1. Writable Signal</h2>
            <p>
                Current Count: <strong>{{ count() }}</strong>
            </p>
            <div class="controls">
                <button (click)="increment()">Add 1</button>
                <button (click)="reset()">Reset</button>
                <button (click)="decrement()" [disabled]="count() === 0">Subtract</button>

        </div>`
        ,
        styles: [`
        .card {
            border: 1px solid #ccc;
            padding: 15rem;
            border-radius: 20px;
        }
        `]
            
            ,

})

export class CounterComponent {
    count = signal(0);

    increment() {
        this.count.update((c) => c + 1);
    }

    decrement() {
        this.count.update((c) =>Math.max(0, c - 1));
    }

    reset() {
        this.count.set(0);
    }
}

export class C2 {}

