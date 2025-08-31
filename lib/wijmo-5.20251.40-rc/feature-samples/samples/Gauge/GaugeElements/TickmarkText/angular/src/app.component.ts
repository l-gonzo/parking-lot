import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';

import { LinearGauge, GaugeDirection } from '@mescius/wijmo.gauge';
import { ComboBox } from '@mescius/wijmo.input';
import { toggleClass } from '@mescius/wijmo';

@Component({
  standalone: true,
  imports: [WjGaugeModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  // update linear gauge direction and style
  directionChanged(gauge: LinearGauge, cmbDirection: ComboBox) {
    gauge.direction = GaugeDirection[cmbDirection.text];
    toggleClass(gauge.hostElement, 'vertical', cmbDirection.text.match(/Up|Down/) != null);
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
