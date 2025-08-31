import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, Inject, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjChartModule } from '@mescius/wijmo.angular2.chart';
import { DataService, TTask } from './app.data';
import { HitTestInfo } from '@mescius/wijmo.chart';
import { format } from '@mescius/wijmo';

@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjChartModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  data: TTask[];
  formatter = this.axisLabelFormatter.bind(this);

  constructor(@Inject(DataService) private dataService: DataService) {
    this.data = dataService.getData();
  }

  // render task name instead of index on y axis
  axisLabelFormatter(engine: any, label: any) {
    var data = this.data;
    for (var i = 0; i < data.length; i++) {
      var item = data[i];
      if (item.index == label.val) {
        label.text = item.name;
        break;
      }
    }
    return label;
  }

  // show task name and duraction in tooltip
  getTooltipContent(ht: HitTestInfo): string {
    var str = format('<b>{name}</b>:<br/>{start:d} - {end:d}', {
      name: ht.item.name,
      start: ht.item.start,
      end: ht.item.end,
    });
    return str;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
