import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';

import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { CollectionView } from '@mescius/wijmo';

@Component({
  standalone: true,
  imports: [WjGridModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data = this._getData();

  private _getData() {
    // create an array with 1000 data items
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(',');
    let products = 'Piano,Violin,Flute,Guitar,Cello'.split(',');
    let data = [];
    for (let i = 0; i < 1000; i++) {
      data.push({
        id: i,
        country: countries[i % countries.length],
        product: products[i % products.length],
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
      });
    }

    // create a paged CollectionView with 6 items per page
    return new CollectionView(data, {
      pageSize: 6,
    });
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
