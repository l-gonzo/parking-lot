import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import * as wjcGrid from '@mescius/wijmo.grid';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  dataSvc: DataService;
  rowCount: number;
  cellCount: number;

  constructor(@Inject(DataService) dataSvc: DataService) {
    this.data = dataSvc.getData(100);
    this.dataSvc = dataSvc;
  }

  initializeGrid(flex: wjcGrid.FlexGrid) {
    this.rowCount = flex.rows.length;
    this.cellCount = flex.hostElement.querySelectorAll('.wj-cell').length;
    flex.updatedView.addHandler((s: wjcGrid.FlexGrid) => {
      this.rowCount = s.rows.length;
      this.cellCount = s.hostElement.querySelectorAll('.wj-cell').length;
    });
    flex.scrollPositionChanged.addHandler((s: wjcGrid.FlexGrid) => {
      // if we're close to the bottom, add 20 items
      if (s.viewRange.bottomRow >= s.rows.length - 1) {
        let view = s.collectionView;
        let index = view.currentPosition; // keep position in case the view is sorted
        this._addData(this.data, 20);
        view.refresh();
        view.currentPosition = index;
      }
    });
  }

  // add random data to an array
  private _addData(data: any[], cnt: number) {
    let more = this.dataSvc.getData(cnt, data.length);
    for (let i = 0; i < more.length; i++) {
      data.push(more[i]);
    }
  }
}

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
