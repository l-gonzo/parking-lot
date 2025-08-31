import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjcChart from '@mescius/wijmo.chart';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartAnnotationModule } from '@mescius/wijmo.angular2.chart.annotation';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, WjChartAnnotationModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('flexChart', { static: true }) chart: wjcChart.FlexChart;
  series1: any[];
  series2: any[];
  series3: any[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.series1 = dataService.getData(50, 0, 3);
    this.series2 = dataService.getData(40, 100, 12);
    this.series3 = dataService.getData(30, -100, 24);
  }
  //
  changeAxisOrigin(e: MouseEvent) {
    let origin = (<HTMLInputElement>e.target).checked ? 0 : null;
    this.chart.axisX.origin = origin;
    this.chart.axisY.origin = origin;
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
