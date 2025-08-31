import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';

import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as wjCore from '@mescius/wijmo';
import * as wjOlap from '@mescius/wijmo.olap';
import { WjOlapModule } from '@mescius/wijmo.angular2.olap';
import { DataService, DataItem } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjOlapModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  ng: wjOlap.PivotEngine;
  ds10: DataItem[];
  ds100: DataItem[];
  ds500: DataItem[];
  ds1M: DataItem[];
  start: number = 0;
  enable100K: boolean = true;
  enable500K: boolean = true;
  result: string;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    var self = this;
    self.ds10 = dataService.addData([], 10e3);
    self.ng = new wjOlap.PivotEngine({
      autoGenerateFields: false,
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
      itemsSource: self.ds10,
      showRowTotals: 'Subtotals',
      rowFields: ['Quarter', 'Region'],
      columnFields: ['Platform', 'Product'],
      valueFields: ['Sales', 'Downloads'],
      updatingView: function () {
        if (self.start == 0) {
          self.start = Date.now();
        }
      },
      updatedView: function (s: wjOlap.PivotEngine) {
        var fmt = 'Summarized <b>{cnt:n0}</b> items in <b>{tm:n0}</b>ms';
        self.result = wjCore.format(fmt, {
          cnt: s.itemsSource.length,
          tm: Date.now() - self.start,
        });
        self.start = 0;
      },
    });
  }
  //
  ngAfterViewInit() {
    this._createDataAsync(100e3, (result: DataItem[]) => {
      this.ds100 = result;
      this.enable100K = false;
    });
    this._createDataAsync(500e3, (result: DataItem[]) => {
      this.ds500 = result;
      this.enable500K = false;
    });
  }
  //
  onButtonClick(e: MouseEvent) {
    switch ((e.target as HTMLElement).id) {
      case '10k':
        this.ng.itemsSource = this.ds10;
        break;
      case '100k':
        this.ng.itemsSource = this.ds100;
        break;
      case '500k':
        this.ng.itemsSource = this.ds500;
        break;
      case '1M':
        this.ng.itemsSource = this.ds1M;
        break;
    }
  }
  //
  _createDataAsync(cnt: number, callback: (result: DataItem[]) => void) {
    var data: DataItem[] = [];
    this._addDataAsync(data, cnt, function () {
      callback(data);
    });
  }

  _addDataAsync(data: DataItem[], cnt: number, callback: (result: DataItem[]) => void) {
    var self = this;
    setTimeout(function () {
      self.dataService.addData(data, Math.min(cnt - data.length, 1000));
      if (data.length == cnt) {
        callback(data);
      } else {
        self._addDataAsync(data, cnt, callback);
      }
    });
  }

  _enableButton(id: string) {
    (document.getElementById(id) as HTMLButtonElement).disabled = false;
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
