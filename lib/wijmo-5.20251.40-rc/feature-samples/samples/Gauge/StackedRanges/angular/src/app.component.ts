import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as gauge from '@mescius/wijmo.gauge';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';
//
@Component({
  standalone: true,
  imports: [WjGaugeModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  @ViewChild('theRadialGauge', { static: true }) theRadialGauge: gauge.RadialGauge;
  @ViewChild('theLinearGauge', { static: true }) theLinearGauge: gauge.LinearGauge;
  @ViewChild('theVerticalGauge', { static: true }) theVerticalGauge: gauge.LinearGauge;
  stackRanges = true;
  //
  ngAfterViewInit() {
    window.setInterval(() => {
      let i = Math.floor(Math.random() * this.theRadialGauge.ranges.length),
        value = this.theRadialGauge.ranges[i].max + (4 * Math.random() - 2);
      //
      value = Math.min(100, Math.max(0, value));
      this.theRadialGauge.ranges[i].max = value;
      this.theLinearGauge.ranges[i].max = value;
      this.theVerticalGauge.ranges[i].max = value;
      //
      this.theRadialGauge.value = value;
      this.theLinearGauge.value = value;
      this.theVerticalGauge.value = value;
    }, 100);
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
