import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridSheetModule } from '@mescius/wijmo.angular2.grid.sheet';
import * as wjcSheet from '@mescius/wijmo.grid.sheet';

@Component({
  standalone: true,
  imports: [WjGridSheetModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  isFrozen: boolean = false;

  @ViewChild('flex', { static: true }) flex: wjcSheet.FlexSheet;

  initializeFlexSheet(flex: wjcSheet.FlexSheet) {
    flex.deferUpdate(() => {
      let colIdx: number, rowIdx: number;

      for (colIdx = 0; colIdx < flex.columns.length; colIdx++) {
        for (rowIdx = 0; rowIdx < flex.rows.length; rowIdx++) {
          flex.setCellData(rowIdx, colIdx, colIdx + rowIdx);
        }
      }
    });

    flex.selectedSheetChanged.addHandler(() => {
      if (flex.frozenColumns > 0 || flex.frozenRows > 0) {
        this.isFrozen = true;
      } else {
        this.isFrozen = false;
      }
    });
  }

  freezeCells() {
    this.flex.freezeAtCursor();
    if (this.flex.frozenColumns > 0 || this.flex.frozenRows > 0) {
      this.isFrozen = true;
    } else {
      this.isFrozen = false;
    }
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
