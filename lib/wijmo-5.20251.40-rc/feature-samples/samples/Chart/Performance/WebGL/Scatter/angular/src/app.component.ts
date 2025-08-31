import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartInteractionModule } from '@mescius/wijmo.angular2.chart.interaction';
import { isIE } from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.chart';
import { DataService } from './app.data';
import { WebGLRenderEngine } from '@mescius/wijmo.chart.webgl';
//
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [BrowserModule, FormsModule, WjInputModule, WjChartModule, WjChartInteractionModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  private _numberOfPoints: number = isIE() ? 10000 : 100000;
  private _numberOfSeries: number = 1;
  private _seriesSymbol: string = 'Dot';
  symbolSize: number = 3;
  useWebGL: boolean = true;
  data: any[] = [];
  notIE: boolean = !isIE();
  //
  private _chart: wjChart.FlexChart;
  private _webglEng = new WebGLRenderEngine();
  private _svgEng = new wjChart.SvgRenderEngine();
  //
  constructor(@Inject(DataService) private dataService: DataService) {}
  //
  get numberOfPoints(): number {
    return this._numberOfPoints;
  }
  set numberOfPoints(value: number) {
    this._numberOfPoints = value;
    this.updateData();
  }
  //
  get numberOfSeries(): number {
    return this._numberOfSeries;
  }
  set numberOfSeries(value: number) {
    this._numberOfSeries = value;
    this.updateData();
  }
  //
  get seriesSymbol(): string {
    return this._seriesSymbol;
  }
  set seriesSymbol(value: string) {
    this._seriesSymbol = value;
  }
  //
  get renderEngine(): wjChart.IRenderEngine {
    return this.useWebGL ? this._webglEng : this._svgEng;
  }
  //
  chartInitialized(chart: wjChart.FlexChart) {
    this._chart = chart;
    this.updateData();
  }
  //
  updateData() {
    if (this._chart) {
      const data = [];
      const nser = this.numberOfSeries;
      const npts = this.numberOfPoints;
      for (let i = 0; i < nser; i++) {
        data.push(
          this.dataService.getData(Math.random() - 0.5, Math.random() - 0.5, npts / nser, 0.5 * (1 - i / nser)),
        );
      }
      this.data = data;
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
