import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjGridStyle from '@mescius/wijmo.grid.style';
import * as wjInput from '@mescius/wijmo.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule, WjInputModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  selectedItem: string;
  flexGridStyle: wjGridStyle.FlexGridStyle;
  styleObject1 = {
    'background-color': 'yellow',
    'font-size': '18px',
  };

  styleObject2 = {
    color: 'red',
  };
  comboData = ['Inline', 'Class-based'];

  // references FlexGrid named 'flex' in the view
  @ViewChild('flex', { static: true }) flex: wjcGrid.FlexGrid;

  @ViewChild('combo', { static: true }) combo: wjInput.ComboBox;

  // DataSvc will be passed by derived classes
  constructor() {
    this.data = this._getData();
  }

  flexInitialized(flexgrid: wjcGrid.FlexGrid) {
    this.flexGridStyle = new wjGridStyle.FlexGridStyle(this.flex);
    this.flex.formatItem.addHandler((s, e) => {
      if (e.panel.cellType == wjcGrid.CellType.RowHeader) e.cell.innerHTML = e.row.toString();
    });
  }

  toggleClass() {
    this.flexGridStyle.toggleClass(this.flex.selection, 'myStyle1');
  }

  toggleClassOnHeaders() {
    this.flexGridStyle.toggleClass(new wjcGrid.CellRange(0, 0, 1, 1), 'myStyle1', this.flex.columnHeaders);
    this.flexGridStyle.toggleClass(new wjcGrid.CellRange(0, 0, 4, 0), 'myStyle1', this.flex.rowHeaders);
  }

  applyStyle() {
    if (this.combo.selectedIndex == 0) this.flexGridStyle.applyStyle(this.flex.selection, this.styleObject1);
    else this.flexGridStyle.applyStyle(this.flex.selection, this.styleObject2, this.flex.cells, false);
  }

  removeStyle() {
    this.flexGridStyle.removeStyle(this.flex.selection, this.styleObject1);
    this.flexGridStyle.removeStyle(this.flex.selection, this.styleObject2);
  }

  clearRangeStyles() {
    this.flexGridStyle.clearAllStyles(this.flex.selection);
  }

  clearAllStyles() {
    this.flexGridStyle.clearAllStyles();
  }

  private _getData() {
    // create some random data
    var countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      data = [];

    for (var i = 0; i < 50; i++) {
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
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
