import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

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
  initializeFlexSheet(flex: wjcSheet.FlexSheet) {
    flex.deferUpdate(() => {
      for (let row = 0; row < flex.rows.length; row++) {
        for (let col = 0; col < flex.columns.length; col++) {
          flex.setCellData(row, col, row + col);
        }
      }
    });
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
