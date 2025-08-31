import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjGridModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data = this._getData();
  dataMap = this._getDataMap();

  private _getDataMap(): wjcGrid.DataMap {
    let countries = 'US,UK,Japan,Other'.split(','),
      arr = countries.map((name, id) => {
        return { id: id, name: name };
      });
    return new wjcGrid.DataMap(arr, 'id', 'name');
  }
  private _getData(): any[] {
    let data = [],
      map = this._getDataMap(),
      len = map.collectionView.items.length;
    for (let i = 0; i < 20; i++) {
      data.push({
        id: i,
        country: Math.floor(Math.random() * len),
        active: i % 5 != 0,
        downloads: Math.round(Math.random() * 200000),
        sales: Math.random() * 100000,
        expenses: Math.random() * 50000,
      });
    }
    return data;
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
