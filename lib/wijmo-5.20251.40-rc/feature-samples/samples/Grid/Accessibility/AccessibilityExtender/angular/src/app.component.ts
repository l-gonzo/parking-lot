import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import * as wjcGrid from '@mescius/wijmo.grid';
import { AccessibilityExtender } from './app.accessibility-extender';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  private _acX: AccessibilityExtender;
  private _toSearch: any;

  // DataSvc will be passed by derived classes
  constructor() {
    this.data = this._getData(100);
  }

  @ViewChild('flex', { static: true } as any) flex: wjcGrid.FlexGrid;

  ngAfterViewInit() {
    this._acX = new AccessibilityExtender(this.flex);
    document.querySelector('#filter').addEventListener('input', (e: any) => {
      clearTimeout(this._toSearch);
      this._toSearch = setTimeout(() => {
        let search = (<HTMLInputElement>e.target).value,
          rx = new RegExp(search, 'i');
        this.flex.collectionView.filter = (item: any) => {
          return !search || JSON.stringify(item).match(rx) != null;
        };

        // notify users that a filter was applied
        setTimeout(() => {
          let msg = search ? 'grid filtered on ' + search : 'filter removed';
          msg += ': ' + this.flex.rows.length + ' items displayed';
          this._acX.alert(msg);
        }, 200);
      }, 900);
    });
  }

  initializeGrid(flex: wjcGrid.FlexGrid) {
    // notify users when columns are sorted
    flex.sortedColumn.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.CellRangeEventArgs) => {
      let col = s.columns[e.col];
      this._acX.alert(
        'column ' + col.header + ' sorted in ' + (col.currentSort == '+' ? 'ascending' : 'descending') + ' order',
      );
    });
  }

  private _getData(count: number) {
    // create some random data
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      products = 'Tents,Boots,Knives,Bows,Arrows,Sleeping Bags,Lamps'.split(','),
      data = [];
    for (let i = 0; i < count; i++) {
      data.push({
        id: i,
        country: countries[i % countries.length],
        product: products[i % products.length],
        active: i % 5 != 0,
        downloads: Math.round(Math.random() * 200000),
        sales: Math.random() * 100000,
        expenses: Math.random() * 50000,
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
