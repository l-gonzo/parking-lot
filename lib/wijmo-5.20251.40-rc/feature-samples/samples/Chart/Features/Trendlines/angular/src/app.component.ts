import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources, AfterViewInit } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartAnalyticsModule } from '@mescius/wijmo.angular2.chart.analytics';
import { DataService } from './app.data';
import * as wjInput from '@mescius/wijmo.input';
import * as wjChart from '@mescius/wijmo.chart';
import * as wjChartAnalytics from '@mescius/wijmo.chart.analytics';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjChartModule, WjChartAnalyticsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  data: any[];
  cbData: string[];
  order: number;
  eqEle: HTMLDivElement;
  trendlineMinX: number;
  trendlineMaxX: number;
  @ViewChild('orderIpt', { static: true }) orderIpt: wjInput.InputNumber;
  @ViewChild('trendline', { static: true }) trendLine: wjChartAnalytics.TrendLine;
  @ViewChild('flexChart', { static: true }) theChart: wjChart.FlexChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.cbData = dataService.getComboData();
    this.order = 2;
    this.trendlineMinX = 0;
    this.trendlineMaxX = 0;
  }

  ngAfterViewInit() {
    this.updateTrendLineRange();
  }

  updateTrendLineRange() {
    if (!this.theChart) return;

    let data: any[] = this.theChart.itemsSource;
    let xValues: number[] = data.map((item) => item.x);
    let minX: number = Math.min(...xValues);
    let maxX: number = Math.max(...xValues);

    let range: number = maxX - minX;
    this.trendlineMinX = minX - range * 0.1; // 10% of range below minX
    this.trendlineMaxX = maxX + range * 0.3; // 30% of range above maxX
  }
  //
  showEquation() {
    if (!this.eqEle) {
      this.eqEle = <HTMLDivElement>document.getElementById('equation');
    }
    this.eqEle.innerHTML = '';
    setTimeout(() => (this.eqEle.innerHTML = this.trendLine.getEquation()), 100);
  }
  //
  randomData() {
    this.data = this.dataService.getData();
    this.updateTrendLineRange();
    this.showEquation();
  }
  //
  valueChanged(s: wjInput.InputNumber) {
    if (s.value >= s.min && s.value <= s.max) {
      this.order = s.value;
      this.updateTrendLineRange();
      this.showEquation();
    }
  }
  //
  textChanged(s: wjInput.ComboBox) {
    let trendLine = this.trendLine;
    if (!trendLine) {
      return;
    }
    trendLine.name = s.text;
    if (s.text) {
      // show trendline
      trendLine.fitType = <any>s.text;
      trendLine.visibility = wjChart.SeriesVisibility.Visible;
    } else {
      // hide trendline
      trendLine.visibility = wjChart.SeriesVisibility.Hidden;
    }
    switch (
      s.text // enable/disable order input
    ) {
      case 'Polynomial':
      case 'Fourier':
        this.orderIpt.isDisabled = false;
        break;
      default:
        this.orderIpt.isDisabled = true;
        break;
    }
    this.updateTrendLineRange();
    this.showEquation();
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
