import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { InputNumber, ComboBox } from '@mescius/wijmo.input';
import { isArray } from '@mescius/wijmo';
import { FlexChart, Palettes } from '@mescius/wijmo.chart';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, AfterViewInit, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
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
  palette: any;
  // references control in the view
  @ViewChild('theChart', { static: true }) theChart: FlexChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.palette = this._getRandomPalette();
  }
  //
  ngAfterViewInit() {
    this.theChart.options = {
      funnel: {
        neckWidth: 0.2,
        neckHeight: 0.4,
        type: 'default',
      },
    };
  }
  //
  widthChanged(input: InputNumber) {
    this.theChart.options.funnel.neckWidth = input.value;
    this.theChart.refresh();
  }
  //
  heightChanged(input: InputNumber) {
    this.theChart.options.funnel.neckHeight = input.value;
    this.theChart.refresh();
  }
  //
  textChanged(combo: ComboBox) {
    this.theChart.options.funnel.type = combo.text.toLowerCase();
    this.theChart.refresh();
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
