import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { WjChartMapModule } from '@mescius/wijmo.angular2.chart.map';
import { getGdpData } from './data';
import { Point, Rect } from '@mescius/wijmo';
import { FlexMap } from '@mescius/wijmo.chart.map';
//
@Component({
  standalone: true,
  imports: [BrowserModule, WjChartMapModule, WjInputModule, WjChartModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  @ViewChild('map') map: FlexMap;

  tooltipContent = (ht: any) => (ht.gdp ? '<b>{name}</b> ${gdp}<br>rank {rank}' : '');

  itemsSourceChanged(layer: any) {
    const bb = new Rect(-29, 36, 90, 35);
    this.map.zoomTo(bb);

    let features = layer.getAllFeatures();
    let pts: any[] = [];

    let gdpData = getGdpData();
    let dataMap = new Map();
    gdpData.forEach((el) => dataMap.set(el.Country, el));

    features.forEach((f: any) => {
      let rect = layer.map.layers[0].getGeoBBox(f);
      let name = f.properties.name;
      let pt = new Point(rect.left + 0.5 * rect.width, rect.top + 0.5 * rect.height);
      if (name == 'Norway') {
        pt = new Point(10.752222, 59.913889);
      } else if (name == 'Russia') {
        pt = new Point(37.617222, 55.755833);
      }
      let el = dataMap.get(name);
      if (el) {
        pts.push({
          x: pt.x,
          y: pt.y,
          name: name,
          gdp: parseFloat(el[2020]),
          rank: parseInt(el['Rank']),
        });
      }
    });
    layer.map.layers[1].itemsSource = pts;
  }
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
