import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { ODataCollectionView } from '@mescius/wijmo.odata';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridFilterModule } from '@mescius/wijmo.angular2.grid.filter';
//
@Component({
  standalone: true,
  imports: [WjGridModule, WjGridFilterModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  customers: ODataCollectionView;
  itemCount: string;

  // DataSvc will be passed by derived classes
  constructor() {
    let url = 'https://services.odata.org/Northwind/Northwind.svc';
    this.customers = new ODataCollectionView(url, 'Customers', {
      sortOnServer: true,
      filterOnServer: true,
    });
  }

  flexInitialized(flexgrid: wjcGrid.FlexGrid) {
    flexgrid.loadedRows.addHandler(() => {
      this.itemCount = flexgrid.rows.length + ' items';
    });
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
