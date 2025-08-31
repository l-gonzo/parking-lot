import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  private _defaultRowHeight: number;

  @ViewChild('flex', { static: true }) flex: wjcGrid.FlexGrid;

  ngAfterViewInit() {
    // get some data
    wjcCore.httpRequest('https://services.odata.org/Northwind/Northwind.svc/Customers?$format=json', {
      success: (xhr: XMLHttpRequest) => {
        let response = JSON.parse(xhr.responseText);
        this.flex.itemsSource = response.value;
        this._updateGridLayout();
      },
    });
    this._defaultRowHeight = this.flex.rows.defaultSize;
    this.flex.addEventListener(window, 'resize', this._updateGridLayout.bind(this));
  }

  initializeGrid(flex: wjcGrid.FlexGrid) {
    flex.formatItem.addHandler((s: wjcGrid.FlexGrid, e: wjcGrid.FormatItemEventArgs) => {
      // show company summary on narrow layout
      if (e.panel == s.cells && e.col == 0) {
        let html = wjcCore.format(
          '<div class="item-header">{CompanyName}</div>' +
            '<div class="item-detail">{ContactName}, {ContactTitle}</div>' +
            '<div class="item-detail">{Address}, {City}, {Country}</div>',
          s.rows[e.row].dataItem,
        );
        e.cell.innerHTML = html;
      }
    });
  }

  private _updateGridLayout() {
    // show/hide columns
    let narrow = this.flex.hostElement.clientWidth < 600;
    this.flex.columns.forEach((col: wjcGrid.Column) => {
      col.visible = col.index == 0 ? narrow : !narrow;
    });
    // make rows taller on phone layout
    this.flex.rows.defaultSize = this._defaultRowHeight * (narrow ? 3 : 1);
    // hide column headers on narrow layouts
    this.flex.headersVisibility = narrow ? wjcGrid.HeadersVisibility.None : wjcGrid.HeadersVisibility.Column;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
