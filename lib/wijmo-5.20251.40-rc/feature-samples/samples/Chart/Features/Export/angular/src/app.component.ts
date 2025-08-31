import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
import * as wjChart from '@mescius/wijmo.chart';
import '@mescius/wijmo.chart.render';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data1: any[];
  data2: any[];
  data3: any[];
  @ViewChild('theChart', { static: true }) theChart: wjChart.FlexChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data1 = dataService.getData(50, 0, 3);
    this.data2 = dataService.getData(40, 100, 12);
    this.data3 = dataService.getData(30, -100, 24);
  }
  //
  export(type: string) {
    this.theChart.saveImageToFile('FlexChart.' + type);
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
