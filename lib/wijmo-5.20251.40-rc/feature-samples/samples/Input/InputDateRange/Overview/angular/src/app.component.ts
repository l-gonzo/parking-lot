import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';

import '@angular/compiler';
import { Component, enableProdMode, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { WjInputModule, WjInputDateRange } from '@mescius/wijmo.angular2.input';
import { DateTime } from '@mescius/wijmo';

@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule, FormsModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  rangeStart = new Date();
  rangeEnd = DateTime.addDays(new Date(), 2);
  predefinedRanges = this._getPredefinedRanges();
  closeOnSelection = true;
  monthCount = 2;
  weeksBefore = 0;
  weeksAfter = 0;
  //
  // get predefined date ranges
  _getPredefinedRanges() {
    let dt = DateTime,
      now = new Date();
    return {
      // custom
      'Custom Range': null,

      // days
      //'Today': [now, now],
      //'Yesterday': [dt.addDays(now, -1), dt.addDays(now, -1)],
      //'Tomorrow': [dt.addDays(now, +1), dt.addDays(now, +1)],

      // weeks
      'This Week': [dt.weekFirst(now), dt.weekLast(now)],
      'Last Week': [dt.weekFirst(dt.addDays(now, -7)), dt.weekLast(dt.addDays(now, -7))],
      'Next Week': [dt.weekFirst(dt.addDays(now, +7)), dt.weekLast(dt.addDays(now, +7))],

      // months
      'This Month': [dt.monthFirst(now), dt.monthLast(now)],
      'Last Month': [dt.monthFirst(dt.addMonths(now, -1)), dt.monthLast(dt.addMonths(now, -1))],
      'Next Month': [dt.monthFirst(dt.addMonths(now, +1)), dt.monthLast(dt.addMonths(now, +1))],

      // years
      'This Year': [dt.yearFirst(now), dt.yearLast(now)],
      'Last Year': [dt.addYears(dt.yearFirst(now), -1), dt.addYears(dt.yearLast(now), -1)],
      'Next Year': [dt.addYears(dt.yearFirst(now), +1), dt.addYears(dt.yearLast(now), +1)],
    } as any;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
