import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
import { Color } from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.input';
import * as wjChart from '@mescius/wijmo.chart';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any[];
  paletteData: any;
  palette: any;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
    this.paletteData = dataService.getPaletteData();
  }
  //
  selectedIndexChanged(s: wjInput.ComboBox) {
    this.palette = s.selectedItem.colors;
  }
  //
  formatItem(e: any) {
    let item = e.data;
    if (item.name && item.colors) {
      // create palette swatch
      let html = '<div style="width:100px;display:inline-block">' + item.name + '</div>';
      item.colors.forEach(
        (clr: any) =>
          (html += `<div style="width:1em;height:1em;display:inline-block;background-color:${clr};"></div>`),
      );
      e.item.innerHTML = html;
    }
  }
  //
  chartItemFormatter(engine: any, ht: wjChart.HitTestInfo, defaultRenderer: any) {
    const pal = ht.chart.palette ? ht.chart.palette : wjChart.Palettes.standard;
    engine.fill = pal[ht.pointIndex]; // each bar has own color
    engine.stroke = null;
    defaultRenderer();
  }
  //
  pieItemFormatter(engine: any, ht: wjChart.HitTestInfo, defaultRenderer: any) {
    let clr = new Color(engine.fill);
    clr.a = 1; // use opaque color
    engine.fill = clr.toString();
    engine.stroke = null;
    defaultRenderer();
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
