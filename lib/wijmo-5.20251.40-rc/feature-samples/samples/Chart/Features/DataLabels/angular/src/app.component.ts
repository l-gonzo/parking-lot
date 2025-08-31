import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, AfterViewInit, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
import { isArray } from '@mescius/wijmo';
import { ComboBox } from '@mescius/wijmo.input';
import { FlexChart, DataLabelRenderEventArgs, Palettes } from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjChartModule, FormsModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements AfterViewInit {
  data: any[];
  comboData: any[];
  palette: any;
  downloadsOnly: boolean;
  @ViewChild('theChart', { static: true }) theChart: FlexChart;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.comboData = dataService.getComboData();
    this.palette = this.getRandomPalette();
    this.downloadsOnly = false;
  }
  //
  ngAfterViewInit() {
    this.theChart.dataLabel.rendering.addHandler(function (_: any, e: DataLabelRenderEventArgs) {
      if (this.downloadsOnly && e.hitTestInfo.series.binding != '2016') {
        e.cancel = true; // labels only for the "downloads" series
      }
    }, this);
  }
  //
  textChanged(s: ComboBox) {
    this.theChart.dataLabel.position = <any>s.text;
  }
  //
  getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
  }
  //
  lbClick(cb: HTMLInputElement) {
    let dl = this.theChart.dataLabel;
    dl.connectingLine = dl.border = cb.checked;
  }
  //
  doClick(cb: HTMLInputElement) {
    this.theChart.invalidate();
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
