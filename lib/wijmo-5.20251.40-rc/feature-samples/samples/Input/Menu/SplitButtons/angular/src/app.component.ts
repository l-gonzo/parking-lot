import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as input from '@mescius/wijmo.input';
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
  data = [
    { header: 'Internet Explorer', value: 'IE' },
    { header: 'Chrome', value: 'CHR' },
    { header: 'Firefox', value: 'FFX' },
    { header: 'Safari', value: 'IOS' },
    { header: 'Opera', value: 'OPR' },
  ];
  //
  itemClicked(menu: input.Menu) {
    alert('Running ' + menu.selectedValue);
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
