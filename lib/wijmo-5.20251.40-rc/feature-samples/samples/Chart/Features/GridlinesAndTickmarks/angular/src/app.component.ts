import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
import { isArray, toggleClass } from '@mescius/wijmo';
import { FlexChart, Palettes } from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  palette: any;
  @ViewChild('theChart', { static: true }) theChart: FlexChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.palette = this.getRandomPalette();
  }
  //
  getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
  }
  //
  customGridLine(cb: HTMLInputElement) {
    toggleClass(this.theChart.hostElement, 'custom-gridlines', cb.checked);
  }
  //
  customUnits(cu: HTMLInputElement) {
    let theChart = this.theChart;
    if (cu.checked) {
      theChart.axisX.majorUnit = 7;
      theChart.axisX.minorUnit = 1;
      theChart.axisY.majorUnit = 20;
      theChart.axisY.minorUnit = 5;
    } else {
      theChart.axisX.majorUnit = null;
      theChart.axisX.minorUnit = null;
      theChart.axisY.majorUnit = null;
      theChart.axisY.minorUnit = null;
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
