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
//
@Component({
  standalone: true,
  imports: [BrowserModule, WjChartModule, WjChartAnalyticsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  safetyMargin = true;
  salesRevenue = true;
  totalCost = true;
  fixedCost = true;
  variableCost = true;
  marginalProfit = true;
  breakEven = true;
  appliedStyles = this.createStyles();
  //
  onClick(event: any) {
    const target = event.target;
    const key = target.id;
    const checked = target.checked;
    this[key] = checked;
    let styles = this.createStyles();
    for (let k in styles) {
      if (k == key) {
        styles[k] = checked ? styles[k] : null;
      } else {
        styles[k] = this.appliedStyles[k];
      }
    }
    this.appliedStyles = styles;
  }
  //
  createStyles() {
    return {
      safetyMargin: { fill: 'lightgreen', strokeWidth: 0 },
      salesRevenue: { stroke: 'rgba(127,42,250,1)', strokeWidth: 3 },
      fixedCost: { stroke: 'grey', strokeWidth: 3 },
      totalCost: { stroke: 'red', strokeWidth: 3 },
      variableCost: { stroke: 'black', strokeWidth: 3 },
      marginalProfit: { stroke: 'green', strokeWidth: 3 },
      breakEven: { stroke: 'rgba(69,171,235,1)', strokeWidth: 3 },
    };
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
