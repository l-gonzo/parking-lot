import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@mescius/wijmo.chart.render';
import * as grid from '@mescius/wijmo.grid';
import * as gridXlsx from '@mescius/wijmo.grid.xlsx';
import * as gauge from '@mescius/wijmo.gauge';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { DataService } from './app.data';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, WjGaugeModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  @ViewChild('flexGrid', { static: true }) flexGrid: grid.FlexGrid;
  @ViewChild('progressBar', { static: true }) progressBar: gauge.LinearGauge;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData(5000);
  }
  //
  export() {
    gridXlsx.FlexGridXlsxConverter.saveAsync(
      this.flexGrid,
      {},
      'FlexGrid.xlsx',
      null,
      null,
      (progress) => (this.progressBar.value = progress),
      true,
    );
  }
  //
  cancel() {
    gridXlsx.FlexGridXlsxConverter.cancelAsync(() => (this.progressBar.value = 0));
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
