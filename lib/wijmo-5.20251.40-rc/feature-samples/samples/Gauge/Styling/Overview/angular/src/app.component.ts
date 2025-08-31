import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as gauge from '@mescius/wijmo.gauge';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';
//
@Component({
  standalone: true,
  imports: [WjGaugeModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  color = new wijmo.Color('grey');
  //
  initGauge(g: gauge.RadialGauge, color: string) {
    g.isReadOnly = false;
    g.thumbSize = 10;
    g.hasShadow = false;
    g.min = 0;
    g.max = 255;
    g.step = 5;
    g.showTicks = true;
    g.tickSpacing = 25;
    g.face.thickness = 0.2;
    g.pointer.thickness = 0.3;
    g.pointer.color = color;
    g.hostElement.style.color = color;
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
