import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  getItemBySearch(query: string, max: number, callback: Function) {
    if (!query) {
      callback(null);
      return;
    }
    //
    wijmo.httpRequest('https://services.odata.org/Northwind/Northwind.svc/Products', {
      data: {
        $format: 'json',
        $select: 'ProductID,ProductName',
        $filter: "indexof(ProductName, '" + query + "') gt -1",
      },
      success: (xhr: XMLHttpRequest) => {
        let response = JSON.parse(xhr.response);
        callback(response.d ? response.d.results : response.value);
      },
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
