import { Wikipedia } from './wikipedia';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchBar } from './search-bar/search-bar';
import { PageList } from './page-list/page-list';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SearchBar, PageList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('wikipedia-search');

  pages = [];

  constructor(private wikipedia: Wikipedia) {}

  onTerm(term: string) {
    this.wikipedia.search(term).subscribe((response: any) => {
      this.pages = response.query.search;
    });
  }
}
