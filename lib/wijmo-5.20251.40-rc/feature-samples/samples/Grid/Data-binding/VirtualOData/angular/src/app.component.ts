import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjcOData from '@mescius/wijmo.odata';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
//
@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  orderDetails: wjcOData.ODataCollectionView;
  virtualOrderDetails: wjcOData.ODataVirtualCollectionView;
  itemCount: string;
  totalItemCount: string;

  // DataSvc will be passed by derived classes
  constructor() {
    // get order details into an ODataCollectionView
    let url = 'https://services.odata.org/Northwind/Northwind.svc',
      table = 'Order_Details_Extendeds';
    this.orderDetails = new wjcOData.ODataCollectionView(url, table);
    this.virtualOrderDetails = new wjcOData.ODataVirtualCollectionView(url, table, {
      loaded: (sender: any, e: any) => {
        this.totalItemCount = wjcCore.format('{totalItemCount:n0} items', sender);
      },
    });
  }

  gridInitialized(flexgrid: wjcGrid.FlexGrid) {
    flexgrid.formatItem.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.FormatItemEventArgs) => {
      // show row indices in row headers
      if (e.panel.cellType == wjcGrid.CellType.RowHeader) {
        e.cell.textContent = (e.row + 1).toString();
      }
    });

    flexgrid.loadedRows.addHandler((sender: wjcGrid.FlexGrid, e: wjcCore.EventArgs) => {
      this.itemCount = wjcCore.format('{length:n0} items', sender.rows);
    });
  }

  virtualGridInitialized(flexgrid: wjcGrid.FlexGrid) {
    flexgrid.formatItem.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.FormatItemEventArgs) => {
      // show row indices in row headers
      if (e.panel.cellType == wjcGrid.CellType.RowHeader) {
        e.cell.textContent = (e.row + 1).toString();
      }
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
