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
import { AggregateSeries } from './AggregateSeries';
import { Aggregate, Globalize } from '@mescius/wijmo';
import { ChartType, FlexChart, HitTestInfo, IRenderEngine } from '@mescius/wijmo.chart';
import { RangeSelector } from '@mescius/wijmo.chart.interaction';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, WjChartInteractionModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  data: any[];
  palette: string[];
  aggSeries: AggregateSeries;
  @ViewChild('theChart', { static: true }) theChart: FlexChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.palette = ['rgba(3,62,118,1)', 'rgba(135,192,72,1)', 'rgba(89,130,44,1)'];
  }
  //
  ngAfterViewInit() {
    this.dataService.getData((data: any) => this.initChart(data));
  }
  //
  initChart(data: any) {
    const theChart = this.theChart;
    theChart.beginUpdate();
    this.data = data;

    const series = new AggregateSeries();
    series.itemsSource = this.data;
    series.chartType = ChartType.Column;
    series.binding = 'close';
    series.bindingX = 'date';
    series.name = 'Aggregate Avg';
    series.groupAggregate = Aggregate.Avg;
    series.autoGroupIntervals = ['YYYY'];
    series.autoInterval = true;
    series.itemFormatter = this.itemFormatter;
    this.aggSeries = series;
    theChart.series.push(series);

    theChart.axisX.min = this.data[0].date;
    theChart.axisX.max = this.data[this.data.length - 1].date;
    theChart.endUpdate();
  }
  //
  tooltip(ht: HitTestInfo) {
    if (!ht) {
      return '';
    } else if (ht.x && ht.y) {
      return '<b>Date:</b> ' + Globalize.formatDate(ht.x, 'MM-dd-yyyy') + '<br>' + '<b>Value:</b> ' + ht.y.toFixed(2);
    }
  }
  //
  itemFormatter(engine: IRenderEngine, hitTestInfo: HitTestInfo) {
    let ht = hitTestInfo;
    let s: any = ht.series,
      len = s.getValues(0).length,
      vLen = s._values.length,
      c: any = ht.chart,
      ax = c.axisX,
      dx = (c._dataInfo.dx * vLen) / len,
      pt = ht.point,
      y = c.axisY.convert(c.axisY.actualMin),
      x = Math.abs(ax.convert(dx) - ax.convert(0));

    engine.drawRect(pt.x - x / 2, pt.y, x, y - pt.y, null, s.symbolStyle);
  }
  //
  rangeChanged(sender: RangeSelector) {
    let theChart = this.theChart;
    theChart.beginUpdate();
    theChart.axisX.min = sender.min;
    theChart.axisX.max = sender.max;
    if (this.aggSeries && this.aggSeries.autoGroupIntervals.length === 1) {
      this.aggSeries.autoGroupIntervals = ['WW', 'MM', 'YYYY'];
    }
    theChart.endUpdate();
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
