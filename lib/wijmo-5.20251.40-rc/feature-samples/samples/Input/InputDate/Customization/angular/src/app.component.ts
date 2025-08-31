import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
//
import '@angular/compiler';
import { Component, enableProdMode, Inject, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  constructor(@Inject(DataService) private dataService: DataService) {
    // change InpuDate icon to a calendar instead of a down arrow (applies to all InputDate controls)
    input.InputDate.controlTemplate =
      '<div style="position:relative" class="wj-template">' +
      '<div class="wj-input">' +
      '<div class="wj-input-group wj-input-btn-visible">' +
      '<input wj-part="input" type="text" class="wj-form-control" />' +
      '<span wj-part="btn" class="wj-input-group-btn" tabindex="-1">' +
      '<button class="wj-btn wj-btn-default" type="button" tabindex="-1">' +
      '<span class="wj-glyph-calendar"></span>' +
      '</button>' +
      '</span>' +
      '</div>' +
      '</div>' +
      '<div wj-part="dropdown" class="wj-content wj-dropdown-panel" ' +
      'style="display:none;position:absolute;z-index:100">' +
      '</div>' +
      '</div>';
    //
    // change the format used to show current month/year (affects all InputDate and Calendar controls)
    wijmo.culture.Globalize.calendar.patterns['y'] = 'MMMM yyyy';
  }
  //
  customizeCalendar(calendar: input.Calendar) {
    calendar.formatItem.addHandler((sender: input.Calendar, e: input.FormatItemEventArgs) => {
      let weekday = e.data.getDay(),
        holiday = this.dataService.getHoliday(e.data);
      //
      wijmo.toggleClass(e.item, 'date-weekend', weekday == 0 || weekday == 6);
      wijmo.toggleClass(e.item, 'date-holiday', holiday != null);
      e.item.title = holiday || '';
    });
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
