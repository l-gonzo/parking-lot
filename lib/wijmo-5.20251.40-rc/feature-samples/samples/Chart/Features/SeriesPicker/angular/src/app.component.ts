import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, ViewChild, enableProdMode, AfterViewInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
import { isArray, isNumber, showPopup, hidePopup, toHeaderCase } from '@mescius/wijmo';
import { ListBox } from '@mescius/wijmo.input';
import { FlexChart, Palettes, Series, SeriesVisibility } from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [FormsModule, WjInputModule, WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  data: any[];
  palette: any;
  @ViewChild('theChart', { static: true }) theChart: FlexChart;
  @ViewChild('theSeriesPicker', { static: true }) theSeriesPicker: ListBox;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.palette = this.getRandomPalette();
  }
  //
  ngAfterViewInit() {
    // auto-generate series
    let item = this.data[0];
    for (let k in item) {
      if (isNumber(item[k])) {
        let series = new Series();
        series.binding = k;
        series.name = toHeaderCase(k);
        series['visible'] = true; // add 'visible' property for binding
        this.theChart.series.push(series);
      }
    }
  }
  //
  getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
  }
  //
  pickerClick(e: Event) {
    showPopup(this.theSeriesPicker.hostElement, e.target, false, true, false);
    this.theSeriesPicker.focus();
    e.preventDefault();
  }
  //
  lostFocus() {
    hidePopup(this.theSeriesPicker.hostElement);
  }
  //
  checkedItemsChanged(s: ListBox) {
    // map extra 'visible' property to 'Series.visibility' values
    this.theChart.series.forEach((series: Series) => {
      series.visibility = s.checkedItems.indexOf(series) > -1 ? SeriesVisibility.Visible : SeriesVisibility.Hidden;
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
