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
  formats: string[];

  @ViewChild('theInputDateTime', { static: true }) private _theInputDateTime: WjInputDateTime;
  @ViewChild('theInputDateTimeReadOnly', { static: true }) private _theInputDateTimeReadOnly: WjInputDateTime;
  @ViewChild('withPlaceholder', { static: true }) private _withPlaceholder: WjInputDateTime;

  constructor() {
    this.date = new Date();
    this.date.setHours(17, 30, 0);
    this.formats = ['g', 'dd-MMM-yy hh:mm tt', 'dd-MMMM HH:mm', 'yyyy-MM-dd HH:mm:ss'];
  }

  textChanged(sender: WjComboBox) {
    const format = sender.text || 'g';
    this._theInputDateTime.format = format;
    this._theInputDateTimeReadOnly.format = format;
    this._withPlaceholder.format = format;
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
