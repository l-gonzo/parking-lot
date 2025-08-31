import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartAnalyticsModule } from '@mescius/wijmo.angular2.chart.analytics';
//
@Component({
  standalone: true,
  imports: [WjChartModule, WjChartAnalyticsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  max = 2 * Math.PI;
  //
  yFunc(x: number) {
    return Math.sin(4 * x) * Math.cos(3 * x);
  }
  //
  paramXFunc(t: number) {
    return 10 * Math.cos(5 * t);
  }
  //
  paramYFunc(t: number) {
    return Math.sin(6 * t);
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
