import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridFilterModule } from '@mescius/wijmo.angular2.grid.filter';
import * as wjcGridFilter from '@mescius/wijmo.grid.filter';
import * as wjcOData from '@mescius/wijmo.odata';

@Component({
  standalone: true,
  imports: [WjGridModule, WjGridFilterModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: wjcOData.ODataCollectionView;
  constructor() {
    let svcUrl = 'https://services.odata.org/Northwind/Northwind.svc';
    this.data = new wjcOData.ODataCollectionView(svcUrl, 'Customers', {
      filterOnServer: true,
      sortOnServer: true,
    });
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
