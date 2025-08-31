import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, Inject, ViewChild, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import * as wjCore from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.input';
import * as wjGrid from '@mescius/wijmo.grid';
import { DataService, DataItem } from './app.data';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjGridModule, FormsModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('flexGrid', { static: true }) flexGrid: wjGrid.FlexGrid;
  @ViewChild('selectionMode', { static: true }) selectionMode: wjInput.ComboBox;
  data: DataItem[];
  comboBoxData: string[];
  currentSelection: string;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) dataSvc: DataService) {
    this.data = dataSvc.getData();
    this.comboBoxData = 'None,Cell,CellRange,Row,RowRange,ListBox'.split(',');
  }
  //
  initializeGrid() {
    this.flexGrid.onSelectionChanged(null);
  }
  //
  onTextChanged() {
    this.flexGrid.selectionMode = wjCore.asEnum(this.selectionMode.selectedIndex, wjGrid.SelectionMode);
  }
  //
  onSelectionChanged() {
    this.currentSelection = wjCore.format('({row},{col})-({row2},{col2})', this.flexGrid.selection);
  }
  //
  onRefreshClick() {
    this.flexGrid.collectionView.refresh();
  }
  //
  onSelectClick() {
    this.selectionMode.text = 'CellRange';
    this.flexGrid.selection = new wjGrid.CellRange(0, 0, 1, 1);
  }
  //
  onListSelectClick() {
    this.selectionMode.text = 'ListBox';
    this.flexGrid.select(0, 0);
    setTimeout(() => {
      [0, 2, 4].forEach((index) => {
        this.flexGrid.rows[index].isSelected = true;
      });
    });
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
