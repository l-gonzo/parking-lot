import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartFinanceModule } from '@mescius/wijmo.angular2.chart.finance';
import { WjChartInteractionModule } from '@mescius/wijmo.angular2.chart.interaction';
import { WjChartAnnotationModule } from '@mescius/wijmo.angular2.chart.annotation';
import { WjChartFinanceAnalyticsModule } from '@mescius/wijmo.angular2.chart.finance.analytics';
import { DataService } from './app.data';
import * as wjChart from '@mescius/wijmo.chart';
import * as wjChartFinance from '@mescius/wijmo.chart.finance';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [
    WjInputModule,
    WjChartModule,
    WjChartFinanceModule,
    WjChartInteractionModule,
    WjChartAnnotationModule,
    WjChartFinanceAnalyticsModule,
    BrowserModule,
  ],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  palette: any;
  tooltip: string;
  selectedFib: string;
  properties: any;
  // references control in the view
  @ViewChild('theChart', { static: true }) theChart: wjChartFinance.FinancialChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.tooltip =
      '<b>Date:{date:MMM dd}</b><br/>' +
      '<table>' +
      '<tr><td>high</td><td>{high:c}</td><tr/>' +
      '<tr><td>low</td><td>{low:c}</td><tr/>' +
      '<tr><td>open</td><td>{open:c}</td><tr/>' +
      '<tr><td>close</td><td>{close:c}</td><tr/>' +
      '</table>';
    this.selectedFib = 'retracements';
    this.properties = {
      retracements: {
        labelPosition: 'Left',
        uptrend: true,
      },
      arcs: {
        labelPosition: 'Top',
        start: new wjChart.DataPoint(46, 19.75),
        end: new wjChart.DataPoint(54, 17.1),
      },
      fans: {
        labelPosition: 'Top',
        start: new wjChart.DataPoint(10, 18.12),
        end: new wjChart.DataPoint(32, 20.53),
      },
      timeZones: {
        labelPosition: 'Right',
        start: 0,
        end: 3,
      },
    };
  }
  //
  valueChanged() {
    if (this.theChart) {
      this.theChart.invalidate();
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
