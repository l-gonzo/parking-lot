import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as chart from '@mescius/wijmo.chart';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartAnimationModule } from '@mescius/wijmo.angular2.chart.animation';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, WjChartAnimationModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  private _sum: number;
  data: any[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this._sum = this.data.map((c) => c.sales).reduce((sum, cur) => sum + cur);
  }
  //
  getLabelContent = (ht: chart.HitTestInfo) => {
    return wijmo.format('{name} {val:p1}', { name: ht.name, val: ht.value / this._sum });
  };
}
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
