import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartMapModule } from '@mescius/wijmo.angular2.chart.map';
import { httpRequest } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
import { FlexMap } from '@mescius/wijmo.chart.map';
//
@Component({
  standalone: true,
  imports: [BrowserModule, WjChartMapModule, WjChartModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('map') map: FlexMap;
  //
  dataMap = new Map();
  colors = Palettes.Diverging.RdYlBu;
  binding = (o: any) => this.dataMap.get(o.properties.name);
  scale = (v: number) => 1 - v;
  //
  ngOnInit() {
    httpRequest('data/temp.json', {
      success: (xhr) => {
        JSON.parse(xhr.responseText).forEach((el: any) =>
          this.dataMap.set(el.State, parseFloat(el.AverageTemperature)),
        );
      },
    });
  }
  //
  zoomTo(layer: any) {
    this.map.zoomTo(layer.getGeoBBox());
  }
  //
  tooltipContent = (f: any) => f.name + ' ' + this.dataMap.get(f.name) + '°F';
}
//

//

//
enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
