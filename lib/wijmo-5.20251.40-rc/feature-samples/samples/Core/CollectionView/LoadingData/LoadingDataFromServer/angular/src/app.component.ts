import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
//
import * as wijmo from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
//
@Component({
  standalone: true,
  imports: [BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  view: wijmo.CollectionView;
  //
  constructor() {
    // create an empty CollectionView
    this.view = new wijmo.CollectionView();
    //
    // populate it with data from a server
    wijmo.httpRequest('https://services.odata.org/Northwind/Northwind.svc/Categories', {
      data: {
        $format: 'json',
        $select: 'CategoryID,CategoryName,Description',
      },
      success: (xhr: XMLHttpRequest) => {
        // got the data, assign it to the CollectionView
        let response = JSON.parse(xhr.response);
        let data = response.d ? response.d.results : response.value;
        //
        // use the result as the sourceCollection
        this.view.sourceCollection = data;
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
