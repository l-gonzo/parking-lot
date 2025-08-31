import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule, WjInputDateTime, WjComboBox } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  date: Date;

  @ViewChild('theInputDateTime', { static: true }) private _theInputDateTime: WjInputDateTime;

  constructor() {
    this.date = new Date();
    this.date.setHours(17, 30, 0);
  }
  //
  // disable weekends
  validate(date: Date) {
    const weekday = date.getDay();
    return weekday != 0 && weekday != 6;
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
