import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartInteractionModule } from '@mescius/wijmo.angular2.chart.interaction';
import { DataService } from './app.data';
import * as wjcCore from '@mescius/wijmo';
import * as wjcChart from '@mescius/wijmo.chart';
import * as wjcChartInteraction from '@mescius/wijmo.chart.interaction';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, WjChartInteractionModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  isViewInitialized = false;
  data: any[];
  palette: any[];
  pt: wjcCore.Point;
  props: any[];
  // references control in the view
  @ViewChild('chart1', { static: true }) chart1: wjcChart.FlexChart;
  @ViewChild('chart2', { static: true }) chart2: wjcChart.FlexChart;
  @ViewChild('chart3', { static: true }) chart3: wjcChart.FlexChart;
  @ViewChild('selector', { static: true }) selector: wjcChartInteraction.RangeSelector;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.palette = ['#88bde6', 'blue', 'red'];
    this.pt = new wjcCore.Point();
    this.markerContent = this.markerContent.bind(this);
    this.props = ['MeanPressure', 'Precipitation'];
  }
  //
  ngAfterViewInit() {
    this.isViewInitialized = true;

    [this.chart1, this.chart2, this.chart3].forEach((chart) => {
      if (chart) {
        chart.rendered.addHandler(() => {
          var ele = chart.hostElement.querySelector('.wj-chart-linemarker');
          if (ele) {
            (<HTMLElement>ele).style.display = 'none';
          }
        });
      }
    });
  }
  //
  rangeChanged() {
    this.update(this.selector.min, this.selector.max);
  }
  //
  update(min: number, max: number) {
    [this.chart1, this.chart2, this.chart3].forEach(function (chart) {
      chart.axisX.min = min;
      chart.axisX.max = max;
      chart.invalidate();
    });
  }
  //
  markerPositionChanged(chart: wjcChart.FlexChart, marker: wjcChart.LineMarker, point: wjcCore.Point) {
    this.pt = point;
    this.changeMarker(chart, marker);
  }
  //
  changeMarker(curChart: wjcChart.FlexChart, marker: wjcChart.LineMarker) {
    if (!this.isViewInitialized) {
      return;
    }
    let curHost = curChart.hostElement,
      vline: HTMLElement = curHost.querySelector('.wj-chart-linemarker-vline');

    [this.chart1, this.chart2, this.chart3].forEach((chart) => {
      if (chart) {
        var ele = <any>chart.hostElement.querySelector('.wj-chart-linemarker');
        if (chart === curChart) {
          ele.style.display = 'block';
        } else {
          ele.style.display = 'none';
        }
      }
    });

    vline.style.height = 326 + 'px';
  }
  //
  markerContent() {
    return this.getMarkercontent(new wjcCore.Point(this.pt.x, NaN));
  }
  getMarkercontent(pt: wjcCore.Point) {
    if (!this.chart1 || !this.chart1.itemsSource) {
      return;
    }
    var chart = this.chart1,
      ht = chart.series[0].hitTest(pt),
      item = chart.itemsSource[ht.pointIndex],
      content = '',
      len = this.props.length;

    if (!item) {
      return;
    }
    for (var i = 0; i < chart.series.length; i++) {
      var series = chart.series[i];
      // find series lines to get its color
      var polyline = series.hostElement.querySelector('polyline');

      // add series info to the marker content
      if (ht.x && ht.y !== null) {
        if (i == 0) {
          content += wjcCore.Globalize.formatDate(ht.x, 'dd-MMM');
        }
        content +=
          '<div style="color:' +
          polyline.getAttribute('stroke') +
          '">' +
          series.name +
          ' = ' +
          item[series.name].toFixed() +
          '</div>';
      }
    }
    for (var i = 0; i < len; i++) {
      content += '<div>' + this.props[i] + ' = ' + item[this.props[i]].toFixed() + '</div>';
    }
    return content;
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
