import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjOlap from '@mescius/wijmo.olap';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';
import { DataService } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjOlapModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('grid', { static: true }) pivotGrid: wjOlap.PivotGrid;
  ng: wjOlap.PivotEngine;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.ng = new wjOlap.PivotEngine({
      itemsSource: dataService.getData(1000), // raw data
      valueFields: ['Amount'], // summarize amounts
      rowFields: ['Buyer', 'Type'], // by buyer and Type
      showRowTotals: 'Subtotals',
      showColumnTotals: 'Subtotals',
    });

    this.ng.fields.getField('Amount').format = 'c0';
    this.ng.fields.getField('Date').format = 'yyyy';
  }
  //
  onTotalsBeforeDataClick(e: MouseEvent) {
    this.pivotGrid.engine.totalsBeforeData = (e.target as HTMLInputElement).checked;
  }
  //
  onCollapsibleSubtotalsClick(e: MouseEvent) {
    this.pivotGrid.collapsibleSubtotals = (e.target as HTMLInputElement).checked;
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
