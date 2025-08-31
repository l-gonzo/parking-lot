import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, AfterViewInit, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartInteractionModule } from '@mescius/wijmo.angular2.chart.interaction';
import { DataService } from './app.data';
import * as wjChart from '@mescius/wijmo.chart';
import * as wjChartInteraction from '@mescius/wijmo.chart.interaction';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjChartModule, WjChartInteractionModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  data: any[];
  mouseAction: string;
  interactiveAxes: string;
  resetDisabled: boolean;
  isTouch: boolean;
  @ViewChild('theChart', { static: true }) theChart: wjChart.FlexChart;
  @ViewChild('chartGestures', { static: true }) chartGestures: wjChartInteraction.ChartGestures;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.mouseAction = 'Zoom';
    this.interactiveAxes = 'XY';
    this.isTouch = navigator.userAgent.match(/iPad/i) != null || /Android/i.test(navigator.userAgent);
    setTimeout(() => {
      this.chartGestures.posX = 0.5;
      this.chartGestures.posY = 0.5;
      this.chartGestures.scaleX = 0.5;
      this.chartGestures.scaleY = 0.5;
    }, 100);
  }
  //
  ngAfterViewInit() {
    this._disableBtn(200);
  }
  //
  resetAxes() {
    if (this.chartGestures) {
      this.chartGestures.reset();
    }
    this._disableBtn();
  }
  //
  rangeChanged() {
    this.resetDisabled = false;
  }
  //
  private _disableBtn(time?: number) {
    window.setTimeout(() => {
      this.resetDisabled = true;
    }, time || 20);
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
