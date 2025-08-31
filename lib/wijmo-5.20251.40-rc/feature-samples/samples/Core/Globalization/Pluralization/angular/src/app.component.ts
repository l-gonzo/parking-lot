import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
//
import * as wijmo from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  private _fmtPluralStr = JSON.stringify({
    count: 'count',
    when: {
      0: 'No items selected.',
      1: 'A single item is selected.',
      2: 'A pair is selected.',
      3: 'A trio is selected.',
      4: 'A quartet is selected.',
      other: '{count:n0} items are selected.',
    },
  });
  //
  format(value: string) {
    return wijmo.format(this._fmtPluralStr, {
      count: value,
    });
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
