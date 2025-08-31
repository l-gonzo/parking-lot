import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import * as wjCore from '@mescius/wijmo';
import * as wjData from '@mescius/wijmo.odata';
import * as wjNav from '@mescius/wijmo.nav';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjNavModule } from '@mescius/wijmo.angular2.nav';
//
@Component({
  standalone: true,
  providers: [],
  imports: [WjNavModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  private _nwindService: string = 'https://services.odata.org/Northwind/Northwind.svc';
  items: any[] = [];
  lazyLoadODataItems: any[] = [];
  lazyLoadODataFunction: Function;
  //
  constructor() {
    var employees: wjData.ODataCollectionView;
    employees = new wjData.ODataCollectionView(this._nwindService, 'Employees', {
      fields: 'EmployeeID,FirstName,LastName'.split(','),
      loaded: () => {
        var items = employees.items.map((e) => {
          e.FullName = e.FirstName + ' ' + e.LastName;
          e.Orders = []; // lazy-load orders
          return e;
        });
        this.lazyLoadODataItems = items;
      },
    });

    // lazy loading function
    this.lazyLoadODataFunction = this._lazyLoadODataFunction.bind(this);
  }

  private _lazyLoadODataFunction(node: wjNav.TreeNode, callback: Function) {
    switch (node.level) {
      // load orders for an employee
      case 0:
        var url = 'Employees(' + node.dataItem.EmployeeID + ')/Orders';
        var orders = new wjData.ODataCollectionView(this._nwindService, url, {
          fields: 'OrderID,ShipName,ShipCountry'.split(','),
          loaded: () => {
            var items = orders.items.map(function (e) {
              e.Order_Details = []; // lazy-order details
              return e;
            });
            callback(items);
          },
        });
        break;

      // load extended details for an order
      case 1:
        var url = 'Order_Details_Extendeds/?$filter=OrderID eq ' + node.dataItem.OrderID;
        var details = new wjData.ODataCollectionView(this._nwindService, url, {
          fields: 'ProductName,ExtendedPrice'.split(','),
          loaded: () => {
            var items = details.items.map((e) => {
              e.Summary = wjCore.format('{ProductName}: {ExtendedPrice:c}', e);
              return e;
            });
            callback(items);
          },
        });
        break;

      // default
      default:
        callback(null);
    }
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
