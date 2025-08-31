import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
//
import '@angular/compiler';
import { Component, enableProdMode, ChangeDetectionStrategy, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private _interval: number = null;
  gradient: wijmo.Color[] = [];
  //
  interpolate(start: string, end: string) {
    let c1 = new wijmo.Color(start),
      c2 = new wijmo.Color(end);
    //
    // calculate new gradient
    this.gradient = [];
    for (let i = 0, cnt = 80; i < cnt; i++) {
      this.gradient.push(wijmo.Color.interpolate(c1, c2, i / cnt));
    }
    //
    // animate the color
    let theColor = <HTMLElement>document.querySelector('#theColor');
    clearInterval(this._interval);
    this._interval = wijmo.animate((pct: number) => {
      theColor.style.background = wijmo.Color.interpolate(c1, c2, pct).toString();
    }, 2000);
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
