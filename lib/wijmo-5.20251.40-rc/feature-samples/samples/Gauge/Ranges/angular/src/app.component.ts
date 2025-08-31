import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjGaugeModule } from '@mescius/wijmo.angular2.gauge';
//
@Component({
  standalone: true,
  imports: [WjGaugeModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  private _showRanges = true;
  //
  gaugeValue = 75;
  radThickness = 0.2;
  linThickness = 0.4;
  //
  get showRanges() {
    return this._showRanges;
  }
  set showRanges(value: boolean) {
    if (this._showRanges !== value) {
      this.radThickness = value ? 0.2 : 1;
      this.linThickness = value ? 0.4 : 1;
      this._showRanges = value;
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
