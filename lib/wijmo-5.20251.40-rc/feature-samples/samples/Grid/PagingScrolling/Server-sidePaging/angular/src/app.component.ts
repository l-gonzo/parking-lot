import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcOData from '@mescius/wijmo.odata';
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
  data: wjcOData.ODataCollectionView;

  constructor() {
    let url = 'https://services.odata.org/Northwind/Northwind.svc';
    this.data = new wjcOData.ODataCollectionView(url, 'Customers', {
      pageSize: 6,
      pageOnServer: true,
      sortOnServer: true,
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
