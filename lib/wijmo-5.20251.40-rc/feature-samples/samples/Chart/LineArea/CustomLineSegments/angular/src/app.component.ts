import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wjChart from '@mescius/wijmo.chart';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: any;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }
  //
  itemFormatter(engine: wjChart.IRenderEngine, ht: wjChart.HitTestInfo, defaultFormat: Function) {
    let binding = 'downloads';
    //
    // check that this is the right series/element
    if (ht.series.binding == binding && ht.pointIndex > 0 && ht.chartElement == wjChart.ChartElement.SeriesSymbol) {
      //
      // get current and previous values
      let chart = ht.series.chart,
        items = chart.collectionView.items,
        valNow = items[ht.pointIndex][binding],
        valPrev = items[ht.pointIndex - 1][binding];
      //
      // add line if value is increasing
      if (valNow > valPrev) {
        let pt1 = chart.dataToPoint(ht.pointIndex, valNow),
          pt2 = chart.dataToPoint(ht.pointIndex - 1, valPrev);
        //
        engine.drawLine(pt1.x, pt1.y, pt2.x, pt2.y, null, {
          stroke: 'gold',
          strokeWidth: 6,
        });
      }
    }
    //
    // render element as usual
    defaultFormat();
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
