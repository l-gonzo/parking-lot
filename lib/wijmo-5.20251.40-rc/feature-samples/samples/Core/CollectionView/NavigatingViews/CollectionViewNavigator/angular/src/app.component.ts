import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { CollectionView } from '@mescius/wijmo';

@Component({
  standalone: true,
  imports: [WjInputModule, WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  view = new CollectionView(this.getData(), {
    pageSize: 5,
  });
  getData() {
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      names = 'Abe,Bob,Chuck,Dan,Ed,Fred'.split(','),
      data = [];
    for (let i = 0; i < 50; i++) {
      data.push({
        id: i,
        name: names[i % names.length],
        country: countries[i % countries.length],
        active: i % 5 != 0,
        downloads: Math.round(Math.random() * 200000),
        sales: Math.round(Math.random() * 20000),
      });
    }
    return data;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
