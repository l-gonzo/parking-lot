import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
//
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridGrouppanelModule } from '@mescius/wijmo.angular2.grid.grouppanel';

@Component({
  standalone: true,
  imports: [WjGridModule, WjGridGrouppanelModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];

  // DataSvc will be passed by derived classes
  constructor() {
    this.data = this._getData();
  }

  private _getData() {
    // create some random data
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      products = 'Phones,Computers,Cameras,Stereos'.split(','),
      data = [];
    for (let i = 0; i < 200; i++) {
      data.push({
        id: i,
        country: countries[i % countries.length],
        product: products[i % products.length],
        downloads: Math.round(100 + Math.random() * 10000),
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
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
