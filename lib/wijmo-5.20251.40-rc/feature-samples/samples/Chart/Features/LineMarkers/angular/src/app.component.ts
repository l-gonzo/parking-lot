import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, AfterViewInit, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  data: any[];
  linesData: string[];
  interactionData: string[];
  lines: string;
  interaction: string;
  lmVisible: boolean;
  @ViewChild('theChart', { static: true }) theChart: wjChart.FlexChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.linesData = dataService.getLinesData();
    this.interactionData = dataService.getInteractionData();
    this.lines = 'Both';
    this.interaction = 'Move';
    this.lmVisible = false;
  }
  //
  markerContent(ht: wjChart.HitTestInfo) {
    return ht.item
      ? wjCore.format('The value on <b>{date:MMM d, yyyy}</b><br/>is <b>{value:c}</b>', ht.item)
      : 'No items here...';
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
}
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
