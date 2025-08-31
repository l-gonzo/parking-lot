import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: wjcCore.CollectionView;
  hideColsGridData: wjcCore.CollectionView;
  countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'];
  products = ['Phones', 'Computers', 'Cameras', 'Stereos'];

  // DataSvc will be passed by derived classes
  constructor() {
    let dataSource = this._getData();
    this.data = new wjcCore.CollectionView(dataSource, {
      sortDescriptions: ['country', 'product'],
      groupDescriptions: ['country', 'product'],
    });
    this.hideColsGridData = new wjcCore.CollectionView(dataSource, {
      sortDescriptions: ['country', 'product'],
      groupDescriptions: ['country', 'product'],
    });
  }

  initializeGrid(grid: wjcGrid.FlexGrid) {
    grid.select(new wjcGrid.CellRange(0, 0), true);
  }

  initializeHideColsGrid(hideColsGrid: wjcGrid.FlexGrid) {
    setTimeout(() => {
      hideColsGrid.select(new wjcGrid.CellRange(0, 2), true);
    });
  }

  private _getData() {
    // generate some random data
    let data = [];
    for (let i = 0; i < 200; i++) {
      data.push({
        id: i,
        country: this.countries[i % this.countries.length],
        product: this.products[i % this.products.length],
        downloads: Math.round(100 + Math.random() * 10000),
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
