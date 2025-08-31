import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';

import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import { PivotEngine } from '@mescius/wijmo.olap';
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
  ng: PivotEngine;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.ng = new PivotEngine({
      autoGenerateFields: false, // turn off auto-generation
      itemsSource: dataService.getData(10000),
      showRowTotals: 'Subtotals',
      fields: [
        { binding: 'date', header: 'Quarter', format: '"Q"q yyyy' },
        { binding: 'date', header: 'Month', format: 'MMMM' },
        { binding: 'agent', header: 'Agent' },
        { binding: 'region', header: 'Region' },
        { binding: 'platform', header: 'Platform' },
        { binding: 'product', header: 'Product' },
        { binding: 'sales', header: 'Sales', format: 'c2' },
        { binding: 'downloads', header: 'Downloads', format: 'n0' },
        { binding: 'revenue', header: 'Revenue', format: 'c2' },
      ],
      rowFields: ['Quarter'],
      columnFields: ['Platform'],
      valueFields: ['Sales', 'Downloads', 'Revenue'],
    });
  }
  //
  onSaveClick() {
    localStorage.viewDefinition = this.ng.viewDefinition;
  }
  //
  onLoadClick() {
    if (localStorage.viewDefinition) {
      this.ng.viewDefinition = localStorage.viewDefinition;
    }
  }
  //
  onButtonClick(e: MouseEvent) {
    var ng = this.ng;
    switch ((e.target as HTMLElement).id) {
      //
      case 'basic':
        ng.rowFields.clear();
        ng.columnFields.clear();
        ng.valueFields.clear();
        ng.rowFields.push('Quarter');
        ng.columnFields.push('Platform');
        ng.valueFields.push('Sales', 'Downloads', 'Revenue');
        break;
      //
      case 'region':
        ng.rowFields.clear();
        ng.columnFields.clear();
        ng.valueFields.clear();
        ng.rowFields.push('Quarter', 'Region');
        ng.valueFields.push('Sales', 'Downloads', 'Revenue');
        break;
      //
      case 'agent-product':
        ng.rowFields.clear();
        ng.columnFields.clear();
        ng.valueFields.clear();
        ng.rowFields.push('Quarter', 'Agent');
        ng.columnFields.push('Platform', 'Product');
        ng.valueFields.push('Sales', 'Downloads', 'Revenue');
        break;
      //
      case 'quarter-month':
        ng.rowFields.clear();
        ng.columnFields.clear();
        ng.valueFields.clear();
        ng.rowFields.push('Quarter', 'Month');
        ng.valueFields.push('Sales', 'Downloads', 'Revenue');
        break;
    }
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
