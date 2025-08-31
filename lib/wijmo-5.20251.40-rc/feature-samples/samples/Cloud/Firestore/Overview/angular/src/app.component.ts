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
import { DataMap } from '@mescius/wijmo.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
//
@Component({
  standalone: true,
  imports: [WjInputModule, WjGridModule, WjChartModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  categories: Collection;
  products: Collection;
  supplierMap: DataMap;

  constructor() {
    // create the Firestore data source
    const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
    const PROJECT_ID = 'test-9c0be';
    let fireStore = new Firestore(PROJECT_ID, API_KEY, {
      collections: ['Products', 'Categories', 'Suppliers'],
    });

    // expose categories and products
    this.categories = fireStore.getCollection('Categories');
    this.products = fireStore.getCollection('Products');

    // expose supplier DataMap
    let suppliers = fireStore.getCollection('Suppliers');
    this.supplierMap = new DataMap(suppliers, 'SupplierID', 'CompanyName');
  }

  // update product filter when selected category changes
  categoryChanged(categoryCombo: ComboBox) {
    let cat = categoryCombo.selectedItem;
    this.products.filter = (item) => {
      return cat == null || cat.CategoryID == item.CategoryID;
    };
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
