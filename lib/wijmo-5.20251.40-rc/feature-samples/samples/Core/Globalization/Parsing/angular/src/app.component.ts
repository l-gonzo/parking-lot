import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
//cultures
import '@mescius/wijmo.cultures/wijmo.culture.en.js';
import '@mescius/wijmo.cultures/wijmo.culture.en-GB.js';
import '@mescius/wijmo.cultures/wijmo.culture.es.js';
import '@mescius/wijmo.cultures/wijmo.culture.de.js';
import '@mescius/wijmo.cultures/wijmo.culture.it.js';
import '@mescius/wijmo.cultures/wijmo.culture.fr.js';
import '@mescius/wijmo.cultures/wijmo.culture.pt.js';
import '@mescius/wijmo.cultures/wijmo.culture.ru.js';
import '@mescius/wijmo.cultures/wijmo.culture.ja.js';
import '@mescius/wijmo.cultures/wijmo.culture.ko.js';
import '@mescius/wijmo.cultures/wijmo.culture.zh.js';
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  dateResult = '';
  numberResult = '';
  //
  private _culture = 'en';
  get culture(): string {
    return this._culture;
  }
  set culture(value: string) {
    if (this._culture != value) {
      this._culture = value;
      wijmo.changeCulture(value);
    }
  }
  //
  parseDate(value: string, format: string) {
    let result = wijmo.Globalize.parseDate(value, format);
    //
    this.dateResult = wijmo.isDate(result)
      ? 'Parsed OK: ' + wijmo.Globalize.format(result, format)
      : '** Could not parse date... **';
  }
  //
  parseNumber(value: string, format: string) {
    let result = wijmo.Globalize.parseFloat(value, format);
    //
    this.numberResult = wijmo.isNumber(result)
      ? 'Parsed OK: ' + wijmo.Globalize.format(result, format)
      : '** Could not parse number... **';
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
