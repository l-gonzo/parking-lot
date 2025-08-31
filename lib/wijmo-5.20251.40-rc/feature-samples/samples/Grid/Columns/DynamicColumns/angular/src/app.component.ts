import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, ViewChild, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { ObservableArray, CollectionView, toHeaderCase, getType } from '@mescius/wijmo';
import { FlexGrid } from '@mescius/wijmo.grid';
import { ListBox } from '@mescius/wijmo.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { getData } from './data';
//
@Component({
  standalone: true,
  imports: [WjGridModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: CollectionView;
  columnsAvailable: CollectionView;
  columns: CollectionView;
  @ViewChild('flex') flex: FlexGrid;

  constructor() {
    var data = getData(50);
    this.data = new CollectionView(data);

    // build list of columns available
    var item = data[0];
    var fields = new ObservableArray();
    for (var key in item) {
      fields.push(key);
    }
    this.columnsAvailable = new CollectionView(fields);

    this.columns = new CollectionView();
    for (var i = 0; i < 3; i++) {
      this.columnsAvailable.moveCurrentToFirst();
      this.addColumn();
    }
  }
  // columns order  should be defined by items/index
  shouldTrackByIndex = true;
  // TrackBy function for custom tracking of columns order
  trackByIndex = (index: number, item: any): any => {
    let colIndex = this.columns.sourceCollection.slice().indexOf(item);
    // to order columns correctly on drag&drop  opertation
    return this.shouldTrackByIndex ? colIndex : item;
  };

  // move item from columnsAvailable to columns
  addColumn() {
    var item = this.columnsAvailable.currentItem,
      index = this.columns.currentPosition;
    if (item) {
      this.columnsAvailable.remove(item);
      this.columns.sourceCollection.splice(Math.max(0, index), 0, item);
      this.columns.moveCurrentTo(item);
    }
  }

  // move item from columns to columnsAvailable
  removeColumn() {
    var item = this.columns.currentItem,
      index = this.columnsAvailable.currentPosition;
    if (item) {
      this.columns.remove(item);
      this.columnsAvailable.sourceCollection.splice(Math.max(0, index), 0, item);
      this.columnsAvailable.moveCurrentTo(item);
    }
  }

  // move a column within the columns collection
  moveColumn(offset: number) {
    this.shouldTrackByIndex = true; // in-case column drag operation not completed
    var item = this.columns.currentItem;
    if (item) {
      var arr = this.columns.sourceCollection,
        index = arr.indexOf(item),
        newIndex = index + offset;
      if (index > -1 && newIndex > -1) {
        arr.splice(index, 1);
        arr.splice(newIndex, 0, item);
        this.columns.moveCurrentTo(item);
      }
    }
  }

  // update columns array if the user moves a column
  // (the ng-for directive cannot do this)
  draggedColumn(s: FlexGrid) {
    this.shouldTrackByIndex = true;
    var columns = new ObservableArray();
    for (var i = 0; i < s.columns.length; i++) {
      columns.push(s.columns[i].binding);
    }
    this.columns.sourceCollection = columns;
  }

  columnHeaderCase(col: string) {
    return toHeaderCase(col);
  }

  getColumnDataType(key: string) {
    let _dataItem = this.data.sourceCollection[0];
    return getType(_dataItem[key]);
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
