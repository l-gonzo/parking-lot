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
//
@Component({
  standalone: true,
  imports: [WjGaugeModule, WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  setTooltips(g: gauge.RadialGauge) {
    // add some tooltips
    let tt = new wijmo.Tooltip(),
      host = g.hostElement;
    tt.showAtMouse = true;
    tt.setTooltip(host.querySelector('.wj-face'), 'Face');
    tt.setTooltip(host.querySelector('.wj-pointer'), 'Pointer');
    tt.setTooltip(host.querySelector('.wj-thumb'), 'Thumb');
    tt.setTooltip(host.querySelector('.wj-ranges'), 'Ranges');
    tt.setTooltip(host.querySelector('.wj-ticks'), 'Tickmarks');
    tt.setTooltip(host.querySelector('.wj-value'), 'Text: Value');
    tt.setTooltip(host.querySelector('.wj-min'), 'Text: Min');
    tt.setTooltip(host.querySelector('.wj-max'), 'Text: Max');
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
