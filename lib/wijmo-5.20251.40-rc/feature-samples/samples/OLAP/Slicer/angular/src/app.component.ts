import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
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
  @ViewChild('slicer', { static: true }) slicer: wjOlap.Slicer;
  ng: wjOlap.PivotEngine;
  fldAmount: wjOlap.PivotField;
  fldDate: wjOlap.PivotField;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.ng = new wjOlap.PivotEngine({
      itemsSource: dataService.getData(1000), // raw data
      valueFields: ['Amount'], // summarize amounts
      rowFields: ['Buyer'], // by buyer
      filterFields: ['Date'], // filter
    });

    (this.fldAmount = this.ng.fields.getField('Amount')), (this.fldDate = this.ng.fields.getField('Date'));
    this.fldAmount.format = 'c0';
    this.fldDate.format = 'MMMM yyyy';
  }
  //
  onShowHeaderClick(e: MouseEvent) {
    this.slicer.showHeader = (e.target as HTMLInputElement).checked;
  }
  //
  onShowCheckboxesClick(e: MouseEvent) {
    this.slicer.showCheckboxes = (e.target as HTMLInputElement).checked;
  }
  //
  onEditFieldClick(e: MouseEvent) {
    this.ng.editField(this.slicer.field);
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
