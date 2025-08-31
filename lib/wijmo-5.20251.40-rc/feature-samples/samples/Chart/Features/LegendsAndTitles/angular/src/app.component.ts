import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { FormsModule } from '@angular/forms';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [FormsModule, WjInputModule, WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  positionData: string[];
  header: string;
  footer: string;
  xTitle: string;
  yTitle: string;
  palette: any;
  customTitles: boolean;
  customLegend: boolean;
  legendPosition: string;
  reverseLegend: boolean;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.positionData = dataService.getComboData();
    this.header = 'My Great Chart';
    this.footer = "powered by Wijmo's FlexChart";
    this.xTitle = 'country';
    this.yTitle = 'values/units';
    this.customTitles = true;
    this.customLegend = true;
    this.reverseLegend = false;
    this.legendPosition = 'Left';
    this.palette = this.getRandomPalette();
    console.log(this.legendPosition);
    /**
         * 
    xTitle.text = 'country';
    yTitle.text = 'values/units';
         */
  }
  //
  getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
  }

  customClass() {
    let cls = '';
    if (this.customTitles) {
      cls += 'custom-titles ';
    }
    if (this.customLegend) {
      cls += 'custom-legend';
    }
    return cls;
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
