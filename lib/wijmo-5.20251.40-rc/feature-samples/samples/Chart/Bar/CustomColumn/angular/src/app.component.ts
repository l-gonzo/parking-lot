import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { FlexChart, Position, Axis } from '@mescius/wijmo.chart';
import { WjChartAnimationModule } from '@mescius/wijmo.angular2.chart.animation';
import { ColumnSeries } from './ColumnSeries';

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
  data: any[];
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }

  initialized(chart: FlexChart, args: any) {
    let axisY2 = new Axis(Position.Right);
    axisY2.min = 0;
    axisY2.title = 'precipitation, inch';

    chart.series.push(new ColumnSeries({ binding: 't', name: 'mean temperature', width: 1, offset: 0.5 }));
    chart.series.push(new ColumnSeries({ binding: 't2023', name: '2023 mean temperature', width: 0.6, offset: -0.3 }));

    chart.series.push(
      new ColumnSeries({ axisY: axisY2, binding: 'p', name: 'mean precipitation', width: 1, offset: 0.5 }),
    );
    chart.series.push(
      new ColumnSeries({ axisY: axisY2, binding: 'p2023', name: '2023 precipitation', width: 0.6, offset: -0.3 }),
    );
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
