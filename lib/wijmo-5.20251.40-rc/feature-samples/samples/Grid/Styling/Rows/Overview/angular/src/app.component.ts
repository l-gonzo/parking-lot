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
  @ViewChild('theGrid', { static: true }) theGrid: wjGrid.FlexGrid;
  data: any;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  onAlternatingRowStepClick(e: MouseEvent) {
    this.theGrid.alternatingRowStep = (e.target as HTMLInputElement).checked ? 1 : 0;
  }
  //
  onloadedRows(grid: wjGrid.FlexGrid) {
    for (var i = 0; i < grid.rows.length; i++) {
      var row = grid.rows[i];
      var item = row.dataItem;
      if (item.sales > 6000) {
        row.cssClass = 'high-value';
      } else if (item.sales < 1000) {
        row.cssClass = 'low-value';
      }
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
