import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjGridModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  customerMap: wjcGrid.DataMap;
  countries = 'US,Germany,UK,Japan,Sweden,Norway,Denmark'.split(',');
  customers = [
    { id: 0, name: 'Paul Perkins', address: '123 Main St' },
    { id: 1, name: 'Susan Smith', address: '456 Grand Ave' },
    { id: 2, name: 'Joan Jett', address: '789 Broad St' },
    { id: 3, name: 'Don Davis', address: '321 Shattuck Ave' },
  ];

  @ViewChild('mainGrid', { static: true }) mainGrid: wjcGrid.FlexGrid;

  // DataSvc will be passed by derived classes
  constructor() {
    this.data = this._getData();
    this.customerMap = new wjcGrid.DataMap(this.customers, 'id', 'name');
  }

  dataMapGridInitialized(flexgrid: wjcGrid.FlexGrid) {
    flexgrid.rowEditEnded.addHandler(() => {
      let column = this.mainGrid.getColumn('customer');
      if (column) {
        column.dataMap = new wjcGrid.DataMap(this.customers, 'id', 'name');
      }
      this.mainGrid.refresh(); // update customer names on the main grid
    });
  }

  private _getData() {
    let data = [];
    for (let i = 0; i < this.countries.length; i++) {
      data.push({
        id: i,
        country: this.countries[i],
        customer: this.customers[i % this.customers.length].id,
        active: i % 5 != 0,
        downloads: Math.round(Math.random() * 200000),
        sales: Math.random() * 100000,
        expenses: Math.random() * 50000,
      });
    }
    return data;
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
