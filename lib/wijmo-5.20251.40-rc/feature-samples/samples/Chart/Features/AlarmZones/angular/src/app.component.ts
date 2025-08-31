import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
import * as wjChart from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    setInterval(() => {
      this.data = dataService.getData();
    }, 1000);
  }

  chartRendering(s: wjChart.FlexChart, e: any) {
    // behind the regular chart elements
    var xMin = s.axisX.actualMin.valueOf(),
      xMax = s.axisX.actualMax.valueOf(),
      yMin = s.axisY.actualMin,
      yMax = s.axisY.actualMax;
    if (isNaN(xMin) && isNaN(xMax)) {
      return;
    }
    this.drawAlarmZone(s, e.engine, xMin, 80, xMax, yMax, 'alarm-zone');
    this.drawAlarmZone(s, e.engine, xMin, 50, xMax, 80, 'warning-zone');
    this.drawAlarmZone(s, e.engine, xMin, yMin, xMax, 50, 'safe-zone');
  }

  // draw an alarm zone into the chart
  drawAlarmZone(
    chart: wjChart.FlexChart,
    engine: wjChart.IRenderEngine,
    xMin: number,
    yMin: number,
    xMax: number,
    yMax: number,
    className: string,
  ) {
    var pt1 = chart.dataToPoint(xMin, yMin);
    var pt2 = chart.dataToPoint(xMax, yMax);
    engine.drawRect(
      Math.min(pt1.x, pt2.x),
      Math.min(pt1.y, pt2.y),
      Math.abs(pt2.x - pt1.x),
      Math.abs(pt2.y - pt1.y),
      className,
    );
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
