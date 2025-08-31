import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import { RadialGauge } from '@mescius/wijmo.gauge';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';

@Component({
  standalone: true,
  imports: [WjGaugeModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  // state
  startAngles = [-90, -45, 0, 45, 90];
  startAngle = -45;
  sweepAngles = [-360, -270, -180, -90, 90, 180, 270, 360];
  sweepAngle = 270;
  tickSpacings = [20, 50, 100, 200, 250];
  tickSpacing = 50;
  needleShapes = 'None,Triangle,Diamond,Hexagon,Rectangle,Arrow,WideArrow,Pointer,WidePointer,Outer'.split(',');
  needleShape = 'Pointer';
  needleLengths = 'Outer,Middle,Inner'.split(',');
  needleLength = 'Middle';

  // create custom needles with the createNeedleElement utility
  _customNeedles = new Map();
  createNeedleElement(points: any[], innerRadius?: number, outerRadius?: number): Element {
    let needle = this._customNeedles.get(points);
    if (!needle) {
      needle = RadialGauge.createNeedleElement(points, innerRadius, outerRadius);
      this._customNeedles.set(points, needle);
    }
    return needle;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
