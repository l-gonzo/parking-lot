import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjGrid from '@mescius/wijmo.grid';
import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { DataService, DataItem } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  @ViewChild('theGrid', { static: true }) theGrid: wjGrid.FlexGrid;
  data: any;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  ngAfterViewInit() {
    const grid = this.theGrid;
    var heightMap: Map<DataItem, number> = null;
    grid.loadingRows.addHandler(function () {
      // save
      heightMap = new Map();
      grid.rows.forEach(function (row: wjGrid.Row) {
        heightMap.set(row.dataItem, row.height);
      });
      console.log('saved');
    });
    grid.loadedRows.addHandler(function () {
      // restore
      grid.rows.forEach(function (row: wjGrid.Row) {
        var height = heightMap.get(row.dataItem);
        if (height != null) {
          row.height = height;
        }
      });
      console.log('restored');
    });
  }
  //
  onReload() {
    this.theGrid.collectionView.refresh();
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
