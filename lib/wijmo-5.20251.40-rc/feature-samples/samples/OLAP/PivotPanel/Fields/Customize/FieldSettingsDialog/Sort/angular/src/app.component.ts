import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjCore from '@mescius/wijmo';
import * as wjOlap from '@mescius/wijmo.olap';
import * as wjInput from '@mescius/wijmo.input';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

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
  @ViewChild('theGrid', { static: true }) pivotGrid: wjOlap.PivotGrid;
  @ViewChild('sortSales', { static: true }) sortSales: wjInput.ComboBox;
  @ViewChild('sortExpenses', { static: true }) sortExpenses: wjInput.ComboBox;
  ng: wjOlap.PivotEngine;
  sortOptions: string[];
  sortOptions2: string[];

  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.ng = new wjOlap.PivotEngine({
      itemsSource: dataService.getData(100),
      rowFields: ['Country', 'Product'],
      valueFields: ['Sales', 'Expenses'],
    });
    //
    this.sortOptions = 'Ascending,Descending'.split(',');
    this.sortOptions2 = 'None,Ascending,Descending'.split(',');
  }

  onSelectedIndexChanged(s: wjInput.ComboBox, field: string) {
    this.ng.fields.getField(field).descending = s.selectedIndex == 1;
  }

  onSubtotalsClick(e: MouseEvent) {
    this.ng.showRowTotals = (e.target as HTMLInputElement).checked
      ? wjOlap.ShowTotals.Subtotals
      : wjOlap.ShowTotals.GrandTotals;
  }

  updateMeasureSort() {
    var sd = this.ng.pivotView.sortDescriptions;
    sd.clear();
    this._addMeasureSort('Sales', this.sortSales.text);
    this._addMeasureSort('Expenses', this.sortExpenses.text);
  }

  _addMeasureSort(fieldName: string, sortDirection: string) {
    if (sortDirection != 'None') {
      var sd = this.ng.pivotView.sortDescriptions,
        cols = this.pivotGrid.columns;
      for (var c = 0; c < cols.length; c++) {
        var binding = cols[c].binding;
        if (binding.indexOf(fieldName) == 0) {
          sd.push(new wjCore.SortDescription(binding, sortDirection == 'Ascending'));
        }
      }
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
