import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import { PivotEngine } from '@mescius/wijmo.olap';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';
import { DataService, TDataItem } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjOlapModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  ng: PivotEngine;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.ng = new PivotEngine({
      autoGenerateFields: false,
      itemsSource: dataService.getData(10000),
      showColumnTotals: 'GrandTotals',
      showRowTotals: 'Subtotals',
      fields: [
        { binding: 'product', header: 'Product' },
        { binding: 'date', header: 'Date', format: 'yyyy "Q"q' },
        {
          header: 'Range',
          dataType: 'String',
          aggregate: 'Cnt',

          // use getValue to calculate the sales range (High, Medium, or Low)
          getValue: (item: TDataItem) => {
            let sales = item.sales;
            return sales <= 13 ? 'Low' : sales >= 17 ? 'High' : 'Medium';
          },
        },
        { binding: 'sales', header: 'Sales', format: 'n0' },
        { binding: 'downloads', header: 'Downloads', format: 'n0' },
        {
          header: 'Conversion',
          dataType: 'Number',
          format: 'p0',

          // getAggregateValue computes an aggregate from a summary row (Sales/Downloads)
          getAggregateValue: (row: any) => (row.Downloads ? row.Sales / row.Downloads : 0),
        },
      ],
      rowFields: ['Date', 'Range'],
      valueFields: ['Sales', 'Downloads', 'Conversion'],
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
