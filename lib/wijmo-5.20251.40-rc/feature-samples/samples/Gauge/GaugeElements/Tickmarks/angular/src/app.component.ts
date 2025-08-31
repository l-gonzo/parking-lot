import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as gauge from '@mescius/wijmo.gauge';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';
//
@Component({
  standalone: true,
  imports: [WjGaugeModule, WjInputModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  showTicks = true;
  tickSpacing = 10;
  //
  changeTickWidth(gauge: gauge.RadialGauge, value: number) {
    (gauge.hostElement.querySelector('.wj-ticks') as HTMLElement).style.strokeWidth = value.toString();
  }
  //
  changeTickColor(gauge: gauge.RadialGauge, value: string) {
    (gauge.hostElement.querySelector('.wj-ticks') as HTMLElement).style.stroke = value;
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
