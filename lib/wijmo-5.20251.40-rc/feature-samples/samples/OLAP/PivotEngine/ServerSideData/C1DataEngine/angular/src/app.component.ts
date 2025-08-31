import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
//
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjOlap from '@mescius/wijmo.olap';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';

//
@Component({
  standalone: true,
  providers: [],
  imports: [WjOlapModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  ngCube: wjOlap.PivotEngine;
  //
  constructor() {
    var svcUrl = 'https://developer.mescius.com/componentone/demos/aspnet/c1webapi/latest/api/dataengine/';

    this.ngCube = new wjOlap.PivotEngine({
      //
      // connect to ComponentOne Data Service
      itemsSource: `${svcUrl}complex10`,
      //
      // build default view
      valueFields: ['Sales', 'Downloads'],
      rowFields: ['Country', 'Product'],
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
