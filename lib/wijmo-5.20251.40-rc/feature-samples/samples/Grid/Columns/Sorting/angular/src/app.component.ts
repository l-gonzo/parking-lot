import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';

import { WjGridModule } from '@mescius/wijmo.angular2.grid';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { CollectionView } from '@mescius/wijmo';
import { AllowSorting } from '@mescius/wijmo.grid';

@Component({
  standalone: true,
  imports: [WjGridModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  view = new CollectionView(this.getData());
  allowSorting = AllowSorting.MultiColumn;
  allowSortingOptions = 'None,SingleColumn,MultiColumn'.split(',');

  // change the allowSorting value
  setAllowSorting(value: number) {
    this.view.sortDescriptions.clear(); // remove current sort
    this.allowSorting = value; // apply the new setting
  }

  // generate some random data
  private getData() {
    let countries = 'US,Germany,UK,Japan,Italy,Greece'.split(','),
      data = [];
    for (let i = 0; i < 200; i++) {
      data.push({
        id: i,
        country: countries[i % countries.length],
        downloads: Math.round(Math.random() * 20000),
        sales: Math.random() * 10000,
        expenses: Math.random() * 5000,
        num1: Math.random() * 5000,
        num2: Math.random() * 5000,
        num3: Math.random() * 5000,
        num4: Math.random() * 5000,
        num5: Math.random() * 5000,
      });
    }
    return data;
  }
}
//

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
