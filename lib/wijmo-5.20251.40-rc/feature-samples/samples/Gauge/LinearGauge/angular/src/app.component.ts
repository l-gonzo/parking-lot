import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as gauge from '@mescius/wijmo.gauge';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';
//
@Component({
  standalone: true,
  imports: [WjGaugeModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  setDirection(g: gauge.LinearGauge, value: string) {
    let el = g.hostElement.style;
    //
    g.direction = <any>value;
    //
    switch (value) {
      case 'Left':
      case 'Right':
        el.height = '2em';
        el.width = '100%';
        break;
      case 'Up':
      case 'Down':
        el.height = '100%';
        el.width = '2em';
        break;
    }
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
