import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjcInput from '@mescius/wijmo.input';

@Component({
  standalone: true,
  imports: [WjGridModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];

  // DataSvc will be passed by derived classes
  constructor() {
    this.data = this._getData();
  }

  @ViewChild('popup', { static: true }) popup: wjcInput.Popup;

  initializeGrid(flex: wjcGrid.FlexGrid) {
    flex.hostElement.addEventListener(
      'keydown',
      (e: KeyboardEvent) => {
        let view = <wjcCore.CollectionView>flex.collectionView;
        // looking for ctrl+Delete
        if (e.ctrlKey && e.keyCode == wjcCore.Key.Delete && view.currentItem) {
          // prevent the grid from getting the key
          e.preventDefault();
          // confirm row deletion
          this.popup.show(true, (sender: wjcInput.Popup) => {
            // delete the row
            if (sender.dialogResult == 'wj-hide-ok') {
              view.remove(view.currentItem);
            }
            // return focus to the grid
            flex.focus();
          });
        }
      },
      true,
    );
  }

  private _getData() {
    // create some random data
    let countries = 'US,Canada,Mexico,Germany,UK,France,Italy,Greece,Holland,Japan,Korea,China'.split(','),
      data = [];
    for (let i = 0; i < 1000; i++) {
      data.push({
        id: i,
        country: countries[i % countries.length],
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
        active: i % 3 == 0,
      });
    }

    return data;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
