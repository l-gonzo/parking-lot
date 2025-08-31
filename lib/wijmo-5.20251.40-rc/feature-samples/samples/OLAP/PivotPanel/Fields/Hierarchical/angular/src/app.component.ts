import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjOlap from '@mescius/wijmo.olap';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';
import { getData } from './app.data';
//
@Component({
  standalone: true,
  imports: [WjOlapModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  ng: wjOlap.PivotEngine;

  constructor() {
    this.ng = new wjOlap.PivotEngine({
      autoGenerateFields: false,
      fields: [
        {
          header: 'Dimensions',
          subFields: [
            { header: 'Buyer', binding: 'buyer' },
            { header: 'Type', binding: 'type' },
            {
              header: 'Date',
              subFields: [
                { header: 'Year', binding: 'date', format: 'yyyy' },
                { header: 'Quarter', binding: 'date', format: '"Q"Q' },
                { header: 'Month', binding: 'date', format: 'MMM' },
              ],
            },
          ],
        },
        {
          header: 'Measures',
          subFields: [{ header: 'Amount', binding: 'amount', format: 'c0' }],
        },
      ],
      valueFields: ['Amount'], // summarize amounts
      rowFields: ['Year', 'Quarter'], // by year and quarter
      columnFields: ['Buyer'], // and by buyer
      showRowTotals: 'Subtotals',
      itemsSource: getData(), // raw data
    });
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
