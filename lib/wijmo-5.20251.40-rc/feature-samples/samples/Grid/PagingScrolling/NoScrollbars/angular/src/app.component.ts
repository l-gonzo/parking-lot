import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];

  constructor() {
    this.data = this._getData();
  }

  @ViewChild('flex', { static: true }) flex: wjcGrid.FlexGrid;

  ngOnInit() {
    // support scrolling with the wheel
    this.flex.hostElement.addEventListener('wheel', (e) => {
      let root = this.flex.hostElement.querySelector('[wj-part="root"]');
      if (root) {
        root.scrollTop += 32 * (e.deltaY < 0 ? -1 : +1);
        e.preventDefault();
      }
    });
  }

  private _getData() {
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(',');
    let data = [];
    for (let i = 0; i < 50; i++) {
      data.push({
        id: i,
        country: countries[i % countries.length],
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
      });
    }
    return data;
  }
}
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
