import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';

import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import {
  InputDate,
  InputTime,
  ComboBox,
  AutoComplete,
  InputNumber,
  InputColor,
  MultiSelect,
  InputMask,
} from '@mescius/wijmo.input';
import { DataMap } from '@mescius/wijmo.grid';
import { getData, getCountries, getProducts, getNames } from './data';

@Component({
  standalone: true,
  imports: [WjGridModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data = getData();
  countries = getCountries();
  products = getProducts();
  productMap = new DataMap(this.products, 'id', 'name');
  names = getNames();
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
