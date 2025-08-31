import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as gauge from '@mescius/wijmo.gauge';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';
import { FormsModule } from '@angular/forms';
//
@Component({
  standalone: true,
  imports: [WjGaugeModule, WjInputModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  // populate gauge with ranges
  createRanges(g: gauge.RadialGauge, cnt: number) {
    g.ranges.clear();
    //
    if (cnt) {
      let colorMin = new wijmo.Color('red'),
        colorMax = new wijmo.Color('green'),
        span = (g.max - g.min) / cnt;
      //
      for (let i = 0; i < cnt; i++) {
        let rng = new gauge.Range(),
          color = wijmo.Color.interpolate(colorMin, colorMax, cnt > 1 ? i / (cnt - 1) : 0);
        //
        rng.min = g.min + i * span;
        rng.max = rng.min + span;
        rng.color = color.toString();
        g.ranges.push(rng);
      }
    }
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
