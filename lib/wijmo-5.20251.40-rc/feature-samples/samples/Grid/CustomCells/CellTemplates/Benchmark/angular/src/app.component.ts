import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { FlexGrid, CellRange } from '@mescius/wijmo.grid';
import { Control } from '@mescius/wijmo';
import * as DataService from './app.data';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  // data
  data = DataService.getData(1500);
  products = DataService.getProducts();
  colors = DataService.getColors();
  countryMap = DataService.getCountryMap();

  // get a country object from a data item
  // (this makes our template expressions simpler)
  getCountry(item: any) {
    return this.countryMap.getDataItem(item.country);
  }

  // compare
  benchmark() {
    let reps = 250;
    let grid = Control.getControl(document.querySelector('.bm-angular')) as FlexGrid;
    let start = Date.now();
    for (let i = 0; i < reps; i++) {
      grid.refresh(true);
    }
    console.log('angular done in', Date.now() - start);

    grid = Control.getControl(document.querySelector('.bm-ct')) as FlexGrid;
    start = Date.now();
    for (let i = 0; i < reps; i++) {
      grid.refresh(true);
    }
    console.log('cellTemplate done in', Date.now() - start);

    grid = Control.getControl(document.querySelector('.bm-none')) as FlexGrid;
    start = Date.now();
    for (let i = 0; i < reps; i++) {
      grid.refresh(true);
    }
    console.log('no template done in', Date.now() - start);
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
