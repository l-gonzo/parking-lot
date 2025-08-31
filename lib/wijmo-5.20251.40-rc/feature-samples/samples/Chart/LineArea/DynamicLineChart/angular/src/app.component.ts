import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjChart from '@mescius/wijmo.chart';
import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  @ViewChild('chart', { static: true }) chart: wjChart.FlexChart;
  data: any;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData(200);
  }
  //
  ngAfterViewInit() {
    this._addPoints();
  }
  //
  private _addPoints() {
    // append new points, remove old points
    let arr = this.chart.collectionView.sourceCollection,
      pt = arr[arr.length - 1],
      y = Math.random() * 100;
    //
    arr.push({ x: pt.x + 1, y: y });
    arr.splice(0, 1);
    //
    // update chart
    this.chart.collectionView.refresh();
    //
    // and keep updating
    setTimeout(() => this._addPoints(), 1000);
  }
}
//\\

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
