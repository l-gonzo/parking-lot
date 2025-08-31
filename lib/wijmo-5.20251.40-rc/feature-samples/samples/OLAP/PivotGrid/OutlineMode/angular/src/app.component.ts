import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';

import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import { PivotEngine, PivotGrid } from '@mescius/wijmo.olap';
import { CellRange } from '@mescius/wijmo.grid';
import { saveFile } from '@mescius/wijmo';
import { DataService } from './app.data';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjOlapModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  ng: PivotEngine;
  outlineMode = true;
  customStyle = true;
  showRowFieldHeaders = true;

  constructor(@Inject(DataService) private dataService: DataService) {
    this.ng = new PivotEngine({
      itemsSource: dataService.getData(1000), // raw data
      showRowTotals: 'Subtotals',
      showColumnTotals: 'None',
      totalsBeforeData: true,
      rowFields: ['Country', 'Product', 'Color'],
      valueFields: ['Sales', 'Expenses', 'Downloads'],
    });
  }

  outlineModeChanged() {
    if (this.outlineMode) {
      this.ng.totalsBeforeData = true;
    } else {
      this.customStyle = false;
    }
  }

  exportToCsv(grid: PivotGrid) {
    let rng = new CellRange(0, 0, grid.rows.length - 1, grid.columns.length - 1),
      csv = grid.getClipString(rng, true, true, true);
    saveFile(csv, 'FlexGrid.csv');
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
