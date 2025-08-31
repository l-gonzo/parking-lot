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
//
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  readonly dateSamples = [
    { format: 'd', description: 'Short Date Pattern' },
    { format: 'D', description: 'Long Date Pattern' },
    { format: 'f', description: 'Full Date/Time Pattern (short time)' },
    { format: 'F', description: 'Full Date/Time Pattern (long time)' },
    { format: 't', description: 'Short Time Pattern' },
    { format: 'T', description: 'Long Time Pattern' },
    { format: "'Q'Q yyyy", description: 'Quarter/Year' },
    { format: 'MMMM dd, yyyy', description: 'Custom format' },
  ];
  //
  readonly numberSamples = [
    { specifier: 'n*', description: 'Number' },
    { specifier: 'n*,', description: 'Number (thousands)' },
    { specifier: 'n*,,', description: 'Number (millions)' },
    { specifier: 'f*', description: 'Fixed-point' },
    { specifier: 'g*', description: 'General (no trailing zeros)' },
    { specifier: 'd*', description: 'Decimal (integers)' },
    { specifier: 'x*', description: 'Hexadecimal (integers)' },
    { specifier: 'c*', description: 'Currency' },
    { specifier: 'c*€', description: 'Currency (explicit currency symbol)' },
    { specifier: 'c* ', description: 'Currency (no currency symbol)' },
    { specifier: 'p*', description: 'Percent' },
  ];
  //
  numValue = 1234.5678;
  precision = 2;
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
  formatDate(format: string) {
    return wijmo.Globalize.format(new Date(), format);
  }
  //
  formatNumber(specifier: string) {
    let format = specifier.replace('*', this.precision.toString());
    return wijmo.Globalize.format(this.numValue, format);
  }
  //
}

//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
