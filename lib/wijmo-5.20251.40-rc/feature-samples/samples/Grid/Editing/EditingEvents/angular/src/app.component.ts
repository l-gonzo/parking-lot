import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import '@mescius/wijmo.input';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  editMsg = '&nbsp;';
  data: any[];
  countries = ['US', 'Germany', 'UK', 'Japan', 'Italy', 'Greece'];

  constructor() {
    this.data = this._getData();
  }

  initializeGrid(flex: wjcGrid.FlexGrid) {
    flex.beginningEdit.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.CellRangeEventArgs) => {
      this.editMsg = '&nbsp;';
      let col = s.columns[e.col];
      if (col.binding != 'overdue') {
        let item = s.rows[e.row].dataItem;
        if (item.overdue) {
          // prevent editing overdue items
          e.cancel = true;
          this.editMsg = 'Overdue items cannot be edited';
        }
      }
    });
    flex.cellEditEnding.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.CellEditEndingEventArgs) => {
      this.editMsg = '&nbsp;';
      let col = s.columns[e.col];
      if (col.binding == 'sales' || col.binding == 'expenses') {
        let value = wjcCore.changeType(s.activeEditor.value, wjcCore.DataType.Number, col.format);
        if (!wjcCore.isNumber(value) || value < 0) {
          // prevent negative sales/expenses
          e.cancel = true;
          this.editMsg = 'Please enter a positive amount';
        }
      }
    });
  }

  private _getData() {
    // create some random data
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
