import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
//
import { Firestore, Collection } from '@mescius/wijmo.cloud';
import { ComboBox } from '@mescius/wijmo.input';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  standalone: true,
  imports: [WjInputModule, WjGridModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  customers: Collection;
  countries: string[];

  constructor() {
    // create the Firestore data source
    const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
    const PROJECT_ID = 'test-9c0be';
    const fireStore = new Firestore(PROJECT_ID, API_KEY);

    // countries to filter by
    this.countries = 'Brazil,France,Germany,UK,USA'.split(',');

    // load the Customers collection (selected fields, server-side paging)
    this.customers = new Collection(fireStore, 'Customers', {
      sortDescriptions: ['CustomerID'],
      fields: ['CustomerID', 'CompanyName', 'ContactName', 'City', 'Country'],
      pageSize: 6,
      pageOnServer: true,
    }).where('Country', '==', this.countries[0]);
  }

  // update filter when selected country changes
  countryChanged(countryCombo: ComboBox) {
    this.customers.where('Country', '==', countryCombo.text);
    this.customers.moveToFirstPage();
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
