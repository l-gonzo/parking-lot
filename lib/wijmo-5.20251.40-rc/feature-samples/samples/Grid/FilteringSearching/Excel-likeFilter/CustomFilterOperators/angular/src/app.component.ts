import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridFilterModule } from '@mescius/wijmo.angular2.grid.filter';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGridFilter from '@mescius/wijmo.grid.filter';

@Component({
  standalone: true,
  imports: [WjGridModule, WjGridFilterModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];

  constructor() {
    this.data = this._getData();
    this._customizeFilterConditions();
  }

  @ViewChild('filter', { static: true }) filter: wjcGridFilter.FlexGridFilter;

  private _customizeFilterConditions() {
    // customize the FlexGridFilter conditions
    let filter = wjcCore.culture.FlexGridFilter,
      Operator = wjcGridFilter.Operator;
    filter.stringOperators = [
      { name: "(doesn't matter)", op: null },
      { name: 'Is', op: Operator.EQ },
      { name: 'Is not', op: Operator.NE },
      { name: 'Is bigger than', op: Operator.GT }, // added
      { name: 'Is smaller than', op: Operator.LT }, // added
    ];
    filter.numberOperators = [
      { name: "(doesn't matter)", op: null },
      { name: 'Is', op: Operator.EQ },
      { name: 'Is not', op: Operator.NE },
      { name: 'Is bigger than', op: Operator.GT },
      { name: 'Is smaller than', op: Operator.LT },
    ];
    filter.dateOperators = [
      { name: "(doesn't matter)", op: null },
      { name: 'Is', op: Operator.EQ },
      { name: 'Is earlier than', op: Operator.LT },
      { name: 'Is later than', op: Operator.GT },
    ];
    filter.booleanOperators = [
      { name: '(not set)', op: null },
      { name: 'Is', op: Operator.EQ },
      { name: 'Is not', op: Operator.NE },
    ];
  }

  private _getData() {
    // create some random data
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      data = [];
    for (let i = 0; i < 200; i++) {
      data.push({
        id: i,
        country: countries[i % countries.length],
        downloads: Math.round(Math.random() * 20000),
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
      });
    }
    return data;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
