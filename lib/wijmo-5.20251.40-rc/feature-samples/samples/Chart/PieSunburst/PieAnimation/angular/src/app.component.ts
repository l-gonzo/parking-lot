import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { isArray, ObservableArray } from '@mescius/wijmo';
import { FlexPie, Palettes } from '@mescius/wijmo.chart';
import { ChartAnimation } from '@mescius/wijmo.chart.animation';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartAnimationModule } from '@mescius/wijmo.angular2.chart.animation';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjChartModule, WjChartAnimationModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('pieAnimation', { static: true }) pieAnimation: ChartAnimation;
  @ViewChild('pieChart', { static: true }) pieChart: FlexPie;
  data: ObservableArray;
  palette: string[];
  //
  private _insertPieIdx = 1;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.palette = this._getRandomPalette();
  }
  //
  private _animationMode = 'All';
  get animationMode() {
    return this._animationMode;
  }
  set animationMode(value: string) {
    if (this._animationMode !== value) {
      this._animationMode = value;
      this.pieAnimation.animate();
    }
  }
  //
  private _easing = 'Swing';
  get easing() {
    return this._easing;
  }
  set easing(value: string) {
    if (this._easing !== value) {
      this._easing = value;
      this.pieAnimation.animate();
    }
  }
  //
  private _duration = 400;
  get duration() {
    return this._duration;
  }
  set duration(value: number) {
    if (this._duration !== value) {
      this._duration = value;
      this.pieAnimation.animate();
    }
  }
  //
  private _innerRadius = 0;
  get innerRadius(): number {
    return this._innerRadius;
  }
  set innerRadius(value: number) {
    if (this._innerRadius !== value && value >= 0 && value <= 1) {
      this.pieChart.innerRadius = this._innerRadius = value;
    }
  }
  //
  resetData() {
    this.data = this.dataService.getData();
    this._insertPieIdx = 1;
  }
  //
  addSlice() {
    this.data.push(this.dataService.getRandomData('added' + this._insertPieIdx));
    this._insertPieIdx++;
  }
  //
  removeSlice() {
    if (this.data.length) {
      this.data.pop();
      this._insertPieIdx = this._insertPieIdx <= 1 ? 1 : this._insertPieIdx--;
    }
  }
  //
  private _getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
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
