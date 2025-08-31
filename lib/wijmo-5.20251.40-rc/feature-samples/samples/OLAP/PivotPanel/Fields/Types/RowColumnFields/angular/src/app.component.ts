import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjOlap from '@mescius/wijmo.olap';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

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
  ngPanel: wjOlap.PivotEngine;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.ngPanel = new wjOlap.PivotEngine({
      itemsSource: dataService.getData(1000), // raw data
      valueFields: ['Amount'], // summarize amounts
      rowFields: ['Buyer', 'Type'], // summarize amounts
    });

    this.ngPanel.fields.getField('Amount').format = 'c0';
    //
    var yearField = this.ngPanel.fields.getField('Date');
    yearField.header = 'Year';
    yearField.format = 'yyyy';
    //
    var quarterField = new wjOlap.PivotField(this.ngPanel, 'date', 'Quarter');
    quarterField.format = '"Q"q';
    this.ngPanel.fields.splice(1, 0, quarterField);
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
