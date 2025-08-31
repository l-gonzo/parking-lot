import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjChart from '@mescius/wijmo.chart';
import * as interaction from '@mescius/wijmo.chart.interaction';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartInteractionModule } from '@mescius/wijmo.angular2.chart.interaction';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, WjChartInteractionModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any;
  palette: string[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.palette = [
      'rgba(3,62,118,1)',
      'rgba(135,192,72,1)',
      'rgba(89,130,44,1)',
      'rgba(83,179,235,1)',
      'rgba(252,101,6,1)',
      'rgba(212,35,35,1)',
      'rgba(227,187,0,1)',
      'rgba(204,204,204,1)',
      'rgba(34,34,34,1)',
    ];
  }
  //
  rangeChanged(sender: interaction.RangeSelector, chart: wjChart.FlexChart) {
    chart.axisX.min = sender.min;
    chart.axisX.max = sender.max;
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
