import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import { Globalize } from '@mescius/wijmo';
import { FormatItemEventArgs } from '@mescius/wijmo.input';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';

@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  numbers = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71];
  dates = [
    new Date(2019, 0, 1),
    new Date(2019, 1, 12),
    new Date(2019, 1, 22),
    new Date(2019, 4, 13),
    new Date(2019, 4, 24),
    new Date(2019, 8, 19),
  ];
  formatDateItem(e: FormatItemEventArgs) {
    e.item.textContent = Globalize.format(e.data, 'd');
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
