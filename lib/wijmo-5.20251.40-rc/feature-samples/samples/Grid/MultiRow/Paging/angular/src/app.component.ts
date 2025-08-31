import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjCore from '@mescius/wijmo';

import '@angular/compiler';
import { Component, Inject, enableProdMode, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridMultirowModule } from '@mescius/wijmo.angular2.grid.multirow';
import { DataService } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridMultirowModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  pagedOrders: wjCore.CollectionView;
  layoutDefinition: any;
  pageText: string;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    const data = dataService.getData();
    this.pagedOrders = data.pagedOrders;
    this.layoutDefinition = data.ldThreeLines;
  }
  //
  ngAfterViewInit() {
    this._updatePageText();
    this.pagedOrders.collectionChanged.addHandler(() => {
      this._updatePageText();
    });
    this.pagedOrders.pageChanged.addHandler(() => {
      this._updatePageText();
    });
  }
  //
  onGotoPageClick(command: string) {
    if (command === 'first') {
      this.pagedOrders.moveToFirstPage();
    } else if (command === 'previous') {
      this.pagedOrders.moveToPreviousPage();
    } else if (command === 'next') {
      this.pagedOrders.moveToNextPage();
    } else if (command === 'last') {
      this.pagedOrders.moveToLastPage();
    }
  }
  //
  private _updatePageText() {
    this.pageText = wjCore.format('{index:n0} / {count:n0}', {
      index: this.pagedOrders.pageIndex + 1,
      count: this.pagedOrders.pageCount,
    });
  }
}
//\\

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
