import { Component } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <h1>Desk Page</h1>
    <router-outlet></router-outlet>
  `
})
export class AppComponent {
  constructor(private meta: Meta, private title: Title) {
    this.title.setTitle('Desk Page');
    this.meta.updateTag({ name: 'og:desc', content: 'root_desc' });
  }
}