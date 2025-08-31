import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import * as DataService from './app.data';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  // data
  data = DataService.getData();
  products = DataService.getProducts();
  colors = DataService.getColors();
  countryMap = DataService.getCountryMap();

  // get a country object from a data item
  // (this makes our template expressions simpler)
  getCountry(item: any) {
    return this.countryMap.getDataItem(item.country);
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
