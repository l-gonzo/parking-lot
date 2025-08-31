import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources, ViewChild } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import * as wjInput from '@mescius/wijmo.input';
import { FlexGrid } from '@mescius/wijmo.grid';

//
@Component({
  standalone: true,
  imports: [WjGridModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  comboBoxData: string[];

  @ViewChild('flex', { static: true }) flex: FlexGrid;
  @ViewChild('allowResizingCb', { static: true }) allowResizingCb: wjInput.ComboBox;
  // DataSvc will be passed by derived classes
  constructor() {
    this.data = this._getData();
    this.comboBoxData = 'None,Columns,Rows,Both,ColumnsAllCells,RowsAllCells,BothAllCells,ColumnsOverflow,RowsOverflow,BothOverflow,ColumnsAllCellsOverflow,RowsAllCellsOverflow,BothAllCellsOverflow'.split(',');

  }

  onTextChanged() {
    this.flex.allowResizing = this.allowResizingCb.selectedValue;
  }
  private _getData() {
    // generate some random data
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      data = [];
    for (let i = 0; i < countries.length; i++) {
      data.push({
        id: i,
        country: countries[i],
        downloads: Math.round(Math.random() * 20000),
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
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
