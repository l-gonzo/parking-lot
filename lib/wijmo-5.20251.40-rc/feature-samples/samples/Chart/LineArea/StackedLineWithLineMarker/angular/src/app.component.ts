import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import { isArray } from '@mescius/wijmo';
import * as chart from '@mescius/wijmo.chart';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartAnimationModule } from '@mescius/wijmo.angular2.chart.animation';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, WjChartAnimationModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any;
  palette: string[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.palette = this._getRandomPalette();
  }
  //
  getMarkerContent(ht: chart.HitTestInfo) {
    if (ht.item) {
      let s = `<b>Populations(in millions)</b></br>Year: ${ht.item.year}`;
      for (let key in ht.item) {
        if (key !== 'year') {
          s += `</br> ${key}: ${ht.item[key]}`;
        }
      }
      return s;
    } else {
      return 'No items here...';
    }
  }
  //
  private _getRandomPalette() {
    let palettes = Object.keys(chart.Palettes).filter((prop) => isArray(chart.Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return chart.Palettes[palettes[rand]];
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
