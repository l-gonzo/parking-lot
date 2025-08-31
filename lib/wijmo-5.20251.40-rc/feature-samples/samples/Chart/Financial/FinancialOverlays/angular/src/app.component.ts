import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartFinanceModule } from '@mescius/wijmo.angular2.chart.finance';
import { WjChartFinanceAnalyticsModule } from '@mescius/wijmo.angular2.chart.finance.analytics';
import { DataService } from './app.data';
import * as wjInput from '@mescius/wijmo.input';
import * as wjChart from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjChartModule, WjChartFinanceModule, WjChartFinanceAnalyticsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  tooltip: string;
  properties: any;
  overlays: any[];
  selectedOverlay: string;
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
    this.overlays = dataService.getOverlays();
    this.selectedOverlay = this.overlays[0].abbreviation;
    this.properties = {
      // Bollinger Bands
      bollingerPeriod: 20,
      bollingerMultiplier: 2,

      // Moving Average Envelopes
      envelopePeriod: 20,
      envelopeType: 'Simple',
      envelopeSize: 0.03,
    };
  }
  //
  bpChanged = (input: wjInput.InputNumber) => {
    if (input.value < input.min || input.value > input.max) {
      return;
    }
    this.properties.bollingerPeriod = input.value;
  };
  //
  bmChanged = (input: wjInput.InputNumber) => {
    if (input.value < input.min || input.value > input.max) {
      return;
    }
    this.properties.bollingerMultiplier = input.value;
  };
  //
  esChanged = (input: wjInput.InputNumber) => {
    if (input.value < input.min || input.value > input.max) {
      return;
    }
    this.properties.envelopeSize = input.value;
  };
  //
  epChanged = (input: wjInput.InputNumber) => {
    if (input.value < input.min || input.value > input.max) {
      return;
    }
    this.properties.envelopePeriod = input.value;
  };
}
//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
