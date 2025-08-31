import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
import { FlexRadar } from '@mescius/wijmo.chart.radar';
import { ChartAnimation, AnimationMode, Easing } from '@mescius/wijmo.chart.animation';
import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartRadarModule } from '@mescius/wijmo.angular2.chart.radar';
import { DataService } from './app.data';

//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, WjChartRadarModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  @ViewChild('chart', { static: true }) chart: FlexRadar;
  data: any;
  palette: any;
  // DataSvc will be passed by derived classes
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.palette = this._getRandomPalette();
  }
  //
  ngAfterViewInit() {
    let ani = new ChartAnimation(this.chart, {
      animationMode: AnimationMode.Series,
      easing: Easing.EaseInOutBounce,
      duration: 500,
    });
    let app = this;
    setTimeout(function () {
      app.chart.itemsSource = app.data;
    }, 200);
  }
  //
  private _getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    return Palettes[palettes[rand]];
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
