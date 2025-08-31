import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGridModule } from '@mescius/wijmo.angular2.grid';

@Component({
  standalone: true,
  imports: [WjGridModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data = this.getData();

  // default clipboard behavior
  onCopying(grid: any, event: any) {
    var selRng = grid.selection,
      readOnlyCells = [];
    // check if cells in the selected range are read only
    for (var row = selRng.topRow; row <= selRng.bottomRow; row++) {
      for (var col = selRng.leftCol; col <= selRng.rightCol; col++) {
        var cell = grid.cells.getCellElement(row, col);
        if (cell && grid.columns[col].isReadOnly) readOnlyCells.push({ row: row, col: col });
      }
    }
    // show popup if a cell read-only is selected
    if (readOnlyCells.length > 0) {
      var popup = document.getElementById('thePopup');
      popup.classList.add('add-popup');
      setTimeout(function () {
        popup.classList.remove('add-popup');
      }, 3000);
    }
  }

  // create some random data
  private getData() {
    let countries = 'US,Germany,UK,Japan,Sweden,Norway,Denmark'.split(','),
      data = [];
    for (let i = 0; i < countries.length; i++) {
      data.push({
        id: i,
        country: countries[i],
        active: i % 5 != 0,
        downloads: Math.round(Math.random() * 200000),
        sales: Math.random() * 100000,
        expenses: Math.random() * 50000,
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
