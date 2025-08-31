import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcOData from '@mescius/wijmo.odata';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjGridFilterModule } from '@mescius/wijmo.angular2.grid.filter';
import { createElement } from '@mescius/wijmo';
import { FlexGrid } from '@mescius/wijmo.grid';
//
@Component({
  standalone: true,
  imports: [WjGridModule, WjGridFilterModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  virtualOrderDetails: wjcOData.ODataVirtualCollectionView;
  url: string = 'https://demodata.mescius.io/adventureworks/odata/v1/';
  tableName: string = 'SalesOrderHeaders';
  fields: string[] =
    'AccountNumber,PurchaseOrderNumber,SalesOrderNumber,SubTotal,TaxAmt,Freight,TotalDue,ModifiedDate'.split(',');
  @ViewChild('virtualGrid', { static: true }) _grid: FlexGrid;
  constructor() {
    // get order details into an ODataCollectionView
    this.virtualOrderDetails = new wjcOData.ODataVirtualCollectionView(this.url, this.tableName, {
      fields: this.fields,
      groupOnServer: true,
      groupDescriptions: ['AccountNumber'], 
      loading: () => this.toggleSpinner(this._grid, true),
      loaded: () => this.toggleSpinner(this._grid, false)
    });
  }
  toggleSpinner(grid: FlexGrid, show: boolean) {
    let _rect = grid.controlRect;
    let elem: HTMLElement = grid.hostElement.querySelector('.spinner');
    if (!elem)
      elem = createElement(`<div class='spinner' style="left:${_rect.left}px;top:${_rect.top}px;width:${_rect.width}px;height:${_rect.height}px;"><img src="resources/Rounded%20blocks.gif"></div>`, grid.hostElement);
    elem.style.display = show ? 'block' : 'none';
  }
}

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
