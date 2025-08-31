import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjGrid from '@mescius/wijmo.grid';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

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
  workers: any;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    this.workers = dataService.getWorkers();
  }
  //
  onLoadedRows(flexGird: wjGrid.FlexGrid, e: wjGrid.FormatItemEventArgs) {
    flexGird.rows.forEach(function (row: wjGrid.Row) {
      row.isReadOnly = false;
    });
  }
  //
  onBeginningEdit(flexGird: wjGrid.FlexGrid, e: wjGrid.CellEditEndingEventArgs) {
    var item = flexGird.rows[e.row].dataItem,
      binding = flexGird.columns[e.col].binding;
    if (!(binding in item)) {
      // property not on this item?
      e.cancel = true; // can't edit!
    }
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
