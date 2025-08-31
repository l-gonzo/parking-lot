import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  rowCount: string;
  cellCount: string;

  // DataSvc will be passed by derived classes
  constructor() {
    this.data = this._getData(100);
  }

  flexInitialized(flexgrid: wjcGrid.FlexGrid) {
    this.rowCount = flexgrid.rows.length.toString();
    this.cellCount = flexgrid.hostElement.querySelectorAll('.wj-cell').length.toString();
    flexgrid.updatedView.addHandler((s, e) => {
      this.rowCount = s.rows.length.toString();
      this.cellCount = s.hostElement.querySelectorAll('.wj-cell').length.toString();
    });
    flexgrid.scrollPositionChanged.addHandler((s, e) => {
      // if we're close to the bottom, add 20 items
      if (s.viewRange.bottomRow >= s.rows.length - 1) {
        let view = s.collectionView;
        let index = view.currentPosition; // keep position in case the view is sorted
        this._addData(this.data, 20);
        view.refresh();
        view.currentPosition = index;
      }
    });
  }

  private _getData(cnt: number, start?: number) {
    let data = [];
    let countries = 'USA,Germany,UK,Japan,Italy,Greece'.split(',');
    if (start == null) {
      start = 0;
    }
    for (let i = 0; i < cnt; i++) {
      data.push({
        id: i + start,
        country: countries[i % countries.length],
        date: new Date(2014, i % 12, i % 28),
        amount: Math.random() * 10000,
        active: i % 4 === 0,
      });
    }
    return data;
  }

  // add random data to an array
  private _addData(data: any, cnt: number) {
    let more = this._getData(cnt, data.length);
    for (let i = 0; i < more.length; i++) {
      data.push(more[i]);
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
