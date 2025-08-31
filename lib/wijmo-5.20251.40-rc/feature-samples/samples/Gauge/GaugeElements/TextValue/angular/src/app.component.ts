import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as gauge from '@mescius/wijmo.gauge';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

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
  @ViewChild('theGauge', { static: true }) theGauge: gauge.RadialGauge;
  showText = 'All';
  //
  get customText() {
    return !!this.theGauge.getText;
  }
  set customText(value: boolean) {
    this.theGauge.getText = value ? this.getTextCallback : null;
  }
  //
  // getText callback function
  private getTextCallback(gauge: gauge.Gauge, part: string, value: number, text: string) {
    switch (part) {
      case 'value':
        if (value <= 10) return 'Empty!';
        if (value <= 25) return 'Low...';
        if (value <= 95) return 'Good';
        return 'Full';
      case 'min':
        return 'empty';
      case 'max':
        return 'full';
    }
    return text;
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
