import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjGrid from '@mescius/wijmo.grid';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { DataService } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('flexGrid', { static: true }) theGrid: wjGrid.FlexGrid;
  data: any;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  onLoadedRows(grid: wjGrid.FlexGrid) {
    setTimeout(() => {
      this.autoSizeRowsAsync(grid);
    }, 50);
  }
  //
  onCellEditEnded(grid: wjGrid.FlexGrid, e: wjGrid.CellEditEndingEventArgs) {
    if (grid.columns[e.col].wordWrap) {
      this.autoSizeRowsAsync(grid, e.row);
    }
  }
  //
  onScrollPositionChanged(grid: wjGrid.FlexGrid, e: wjGrid.CellRangeEventArgs) {
    var vr = grid.viewRange;
    for (var r = vr.topRow; r <= vr.bottomRow; r++) {
      if (grid.rows[r].height == null) {
        grid.autoSizeRows(r, r);
        //console.log('autosized row ' + r)
      }
    }
  }
  //
  onResizedColumn(grid: wjGrid.FlexGrid, e: wjGrid.CellRangeEventArgs) {
    if (grid.columns[e.col].wordWrap) {
      this.autoSizeRowsAsync(grid);
    }
  }
  //
  autoSizeRowsAsync(grid: wjGrid.FlexGrid, rowIndex?: number) {
    if (rowIndex != null) {
      grid.rows[rowIndex].height = null;
    } else {
      grid.rows.forEach((row: any) => (row.height = null));
    }
    grid.onScrollPositionChanged();
  }
  //
  onAsSyncClick() {
    var start = Date.now();
    this.theGrid.autoSizeRows();
    alert('AutoSized all rows in ' + (Date.now() - start) + 'ms');
  }
}
//\\

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
