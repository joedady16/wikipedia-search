import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-page-list',
  imports: [],
  templateUrl: './page-list.html',
  styleUrl: './page-list.css',
})
export class PageList {
  @Input() pages = [];

  constructor() {}

  ngOnInit() {}
}
