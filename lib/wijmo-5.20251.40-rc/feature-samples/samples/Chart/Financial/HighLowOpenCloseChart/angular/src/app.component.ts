import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, AfterViewInit, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  data: any[];
  lmVisible: boolean;
  @ViewChild('theChart', { static: true }) theChart: wjChart.FlexChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.lmVisible = false;
  }
  //
  ngAfterViewInit() {
    // show the marker when the mouse is over the chart
    this.theChart.addEventListener(this.theChart.hostElement, 'mouseenter', () => {
      this.lmVisible = true;
    });
    this.theChart.addEventListener(this.theChart.hostElement, 'mouseleave', () => {
      this.lmVisible = false;
    });
  }
  //
  markerContent(ht: wjChart.HitTestInfo) {
    if (ht.item) {
      let s = `<b>Date</b>: ${wjCore.Globalize.formatDate(ht.item.date, 'yyyy-MM-dd')}`;
      for (let key in ht.item) {
        if (key !== 'date') {
          s += `</br> ${key}: ${ht.item[key]}`;
        }
      }
      return s;
    } else {
      return 'No items here...';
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
