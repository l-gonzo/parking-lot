import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
//
import { GoogleSheet, Sheet } from '@mescius/wijmo.cloud';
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
  categories: Sheet;
  products: Sheet;
  supplierMap: DataMap;

  constructor() {
    // create the GoogleSheet data source
    const API_KEY = 'AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y';
    const SHEET_ID_NW = '1qnf-FCONZj_AmOlyNkpIA3mKvP8FQtVOr7K8Awpo360';
    let gs = new GoogleSheet(SHEET_ID_NW, API_KEY, {
      sheets: ['Products', 'Categories', 'Suppliers'],
    });

    // expose categories and products
    this.categories = gs.getSheet('Categories');
    this.products = gs.getSheet('Products');

    // expose supplier DataMap
    let suppliers = gs.getSheet('Suppliers');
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
