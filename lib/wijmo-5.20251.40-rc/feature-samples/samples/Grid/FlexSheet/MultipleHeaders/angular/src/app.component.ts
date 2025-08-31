import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridSheetModule } from '@mescius/wijmo.angular2.grid.sheet';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjcSheet from '@mescius/wijmo.grid.sheet';

@Component({
  standalone: true,
  imports: [WjGridSheetModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('flex', { static: true }) flex: wjcSheet.FlexSheet;
  initializeFlexSheet(flex: wjcSheet.FlexSheet) {
    flex.deferUpdate(() => {
      for (let row = 0; row < flex.rows.length; row++) {
        for (let col = 0; col < flex.columns.length; col++) {
          flex.setCellData(row, col, row + col);
        }
      }
    });
  }

  addRowHeader() {
    this.flex.rowHeaders.columns.push(new wjcGrid.Column());
  }

  removeRowHeader() {
    let colCnt = this.flex.rowHeaders.columns.length;
    if (colCnt > 0) {
      this.flex.rowHeaders.columns.removeAt(colCnt - 1);
    }
  }

  addColumnHeader() {
    this.flex.columnHeaders.rows.push(new wjcGrid.Row());
  }

  removeColumnHeader() {
    let rowCnt = this.flex.columnHeaders.rows.length;
    if (rowCnt > 0) {
      this.flex.columnHeaders.rows.removeAt(rowCnt - 1);
    }
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
