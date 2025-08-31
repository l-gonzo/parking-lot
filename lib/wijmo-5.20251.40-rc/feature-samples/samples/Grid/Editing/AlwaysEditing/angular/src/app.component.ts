import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { DataType } from '@mescius/wijmo';
import { FlexGrid } from '@mescius/wijmo.grid';
import '@mescius/wijmo.input';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'];

  constructor() {
    this.data = this._getData();
  }

  startEditing(flex: FlexGrid) {
    let index = flex.selection.col,
      col = index > -1 ? flex.columns[index] : null;
    if (col && !col.isReadOnly && col.dataType != DataType.Boolean) {
      setTimeout(() => {
        flex.startEditing(false); // quick mode
      }, 50); // let the grid update first
    }
  }

  // create some random data
  private _getData() {
    let data = [];
    for (let i = 0; i < this.countries.length; i++) {
      data.push({
        id: i,
        country: this.countries[i],
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
        overdue: i % 4 == 0,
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
