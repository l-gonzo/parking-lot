import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjOlap from '@mescius/wijmo.olap';
import * as wjInput from '@mescius/wijmo.input';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';
import { DataService } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjOlapModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  ng: wjOlap.PivotEngine;
  fld: wjOlap.PivotField;
  showAsOptions: string[];
  showAsText: string;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.ng = new wjOlap.PivotEngine({
      autoGenerateFields: false, // turn off auto-generation
      fields: [
        // specify the fields we want (no date)
        { binding: 'date', header: 'Year', format: 'yyyy' },
        { binding: 'date', header: 'Period', format: 'MMM' },
        { binding: 'buyer', header: 'Person' },
        { binding: 'type', header: 'Category' },
        { binding: 'amount', header: 'Amount', format: 'c0', aggregate: 'Sum' },
        { binding: 'amount', header: 'Show As', format: 'c0', aggregate: 'Sum' },
      ],
      itemsSource: dataService.getData(1000), // raw data
      showRowTotals: 'Subtotals',
      valueFields: ['Amount', 'Show As'], // show amount spent
      rowFields: ['Year', 'Period'], // by Year and Quarter
    });
    this.fld = this.ng.fields.getField('Show As');
    this.showAsText = wjOlap.ShowAs[this.fld.showAs];
    //
    this.showAsOptions =
      'NoCalculation,DiffRow,DiffRowPct,DiffCol,DiffColPct,PctGrand,PctRow,PctCol,RunTot,RunTotPct'.split(',');
  }
  //
  onTextChanged(combox: wjInput.ComboBox) {
    this.fld.showAs = wjOlap.ShowAs[combox.text];
    this.fld.format = combox.text.indexOf('Pct') > -1 ? 'p0' : 'c0';
  }
  //
  onPeriodInColumns(e: MouseEvent) {
    let list = (e.target as HTMLInputElement).checked ? this.ng.columnFields : this.ng.rowFields;
    list.push('Period');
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
