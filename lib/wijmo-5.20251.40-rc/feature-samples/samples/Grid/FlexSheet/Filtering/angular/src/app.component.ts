import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, Inject, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridSheetModule } from '@mescius/wijmo.angular2.grid.sheet';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjcSheet from '@mescius/wijmo.grid.sheet';
import { DataService } from './app.data';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridSheetModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  private _countries: string[];
  private _products: string[];

  constructor(@Inject(DataService) dataSvc: DataService) {
    this.data = dataSvc.getData(50);
    this._countries = dataSvc.countries;
    this._products = dataSvc.products;
  }

  @ViewChild('flex', { static: true }) flex: wjcSheet.FlexSheet;

  initializeFlexSheet(flex: wjcSheet.FlexSheet) {
    flex.deferUpdate(() => {
      let column = flex.columns.getColumn('countryId');
      if (column && !column.dataMap) {
        column.dataMap = this._buildDataMap(this._countries);
      }
      column = flex.columns.getColumn('productId');
      if (column && !column.dataMap) {
        column.dataMap = this._buildDataMap(this._products);
      }
      column = flex.columns.getColumn('amount');
      if (column) {
        column.format = 'c2';
      }
    });
  }

  showFilter() {
    this.flex.showColumnFilter();
  }

  // build a data map from a string array using the indices as keys
  private _buildDataMap(items: string[]) {
    let map = [];
    for (let i = 0; i < items.length; i++) {
      map.push({ key: i, value: items[i] });
    }
    return new wjcGrid.DataMap(map, 'key', 'value');
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
