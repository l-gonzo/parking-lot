import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcCore from '@mescius/wijmo';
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
  data = this.getData();
  countries = this.getCountries();
  logText: string = 'please select a range on the grid';

  flexInitialized(flexgrid: wjcGrid.FlexGrid) {
    this.logText = '';
    flexgrid.beginningEdit.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.CellRangeEventArgs) => {
      let col = s.columns[e.col];
      if (col.binding != 'overdue') {
        let item = s.rows[e.row].dataItem;
        if (item.overdue) {
          // prevent editing overdue items
          e.cancel = true;
          this.logText = 'Overdue items cannot be edited';
        }
      }
    });
    flexgrid.cellEditEnding.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.CellEditEndingEventArgs) => {
      this.logText = '';
      let col = s.columns[e.col];
      if (col.binding == 'sales' || col.binding == 'expenses') {
        let value = wjcCore.changeType(s.activeEditor.value, wjcCore.DataType.Number, col.format);
        if (!wjcCore.isNumber(value) || value < 0) {
          // prevent negative sales/expenses
          e.cancel = true;
          this.logText = 'Please enter a positive amount';
        }
      }
    });
  }

  getCountries() {
    return ['US', 'Germany', 'UK', 'Japan', 'Sweden', 'Norway', 'Denmark'];
  }
  getData() {
    return this.getCountries().map((country, index) => {
      return {
        id: index,
        country: country,
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
        overdue: (index + 1) % 4 == 0,
      };
    });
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
