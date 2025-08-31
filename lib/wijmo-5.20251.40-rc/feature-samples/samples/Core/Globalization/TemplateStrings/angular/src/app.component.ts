import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
//
import * as wijmo from '@mescius/wijmo';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
//
@Component({
  standalone: true,
  imports: [BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  format1() {
    let msg = wijmo.format('Welcome {name}! You have {miles:n0} miles in your account.', {
      name: 'Joe',
      miles: 2332123,
    });
    alert(msg);
  }
  //
  format2() {
    let msg = wijmo.format('{name}, thanks for being a customer since {date:D}.', {
      name: 'Joe',
      date: new Date(),
    });
    alert(msg);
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
