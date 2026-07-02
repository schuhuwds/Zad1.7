import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

@Component({
  selector: 'app-inline',
  standalone: true,
  template: `
    <h2>Open Graph Page</h2>
    <div>
      <p>Open Graph мета-теги:</p>
      <ul>
        <li>og:title: The Rock</li>
        <li>og:type: video.movie</li>
        <li>og:url: //www.imdb.com/title/tt0117500/</li>
      </ul>
    </div>
  `
})
export class InlineComponent implements OnInit {
  constructor(private meta: Meta, private title: Title) {}

  ngOnInit() {
    this.title.setTitle('Open Graph Page');
    this.meta.updateTag({ property: 'og:title', content: 'The Rock' });
    this.meta.updateTag({ property: 'og:type', content: 'video.movie' });
    this.meta.updateTag({ property: 'og:url', content: '//www.imdb.com/title/tt0117500/' });
  }
}