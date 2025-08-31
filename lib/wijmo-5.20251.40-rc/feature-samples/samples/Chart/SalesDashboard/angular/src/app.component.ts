import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';
import { DataService } from './app.data';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, WjGaugeModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any;
  chartData: any[];
  pieData: any[];
  bulletsData: any[];
  pieHeader: string;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getSales();
    this.chartData = this.data.month;
    this.pieData = this.data.category;
    this.bulletsData = this.data.category;
    this.pieHeader = '2018 Product Sales';
  }
  //
  pieLabel(ht: any) {
    let sum = ht.chart.itemsSource.map((c: any) => c.actual).reduce((sum: number, cur: number) => sum + cur);
    return wjCore.Globalize.format(ht.value / sum, 'p0');
  }
  //
  chartSelectionChanged(chart: wjChart.FlexChart) {
    var selIndex = chart._selectionIndex;
    let data = this.data;
    //
    if (selIndex == null || selIndex == -1) {
      this.pieData = data.category;
      this.pieHeader = '2018 Product Sales';
      this.bulletsData = data.category;
    } else {
      let d = data.month[selIndex];
      this.pieData = d.items;
      this.pieHeader = d.month + ' Product Sales';
      this.bulletsData = d.items;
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
