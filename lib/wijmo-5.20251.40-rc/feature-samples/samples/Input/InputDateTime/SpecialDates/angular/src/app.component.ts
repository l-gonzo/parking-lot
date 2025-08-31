import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';

import './styles.css';
//
import '@angular/compiler';
import { Component, OnInit, enableProdMode, ViewChild, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule, WjInputDateTime, WjComboBox } from '@mescius/wijmo.angular2.input';
//
@Component({
  standalone: true,
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent {
  date: Date;

  private today: Date;
  private lastServiceDate: Date;

  @ViewChild('theInputDateTime', { static: true }) private _theInputDateTime: WjInputDateTime;

  constructor() {
    this.date = new Date();
    this.date.setHours(17, 30, 0);
  }

  ngOnInit(): void {
    this.today = new Date();
    this.today.setHours(0, 0, 0, 0);

    const todayWeekday = this.today.getDay();
    let shift: number;
    switch (todayWeekday) {
      case 0:
        shift = 5;
        break;
      case 6:
        shift = 6;
        break;
      default:
        shift = 7;
    }

    this.lastServiceDate = new Date();
    this.lastServiceDate.setHours(0, 0, 0, 0);
    this.lastServiceDate.setDate(this.lastServiceDate.getDate() + shift);
  }

  customizeCalendar(calendar: input.Calendar) {
    calendar.formatItem.addHandler((sender: input.Calendar, e: input.FormatItemEventArgs) => {
      const weekday = e.data.getDay();
      //
      const isWeekend = weekday == 0 || weekday == 6;
      wijmo.toggleClass(e.item, 'date-weekend', weekday == 0 || weekday == 6);

      const isOldDate = e.data < this.today;
      wijmo.toggleClass(e.item, 'date-old', !isWeekend && isOldDate);
      //
      // is one of the first five working days
      const isServiceDate = e.data > this.today && e.data <= this.lastServiceDate;
      wijmo.toggleClass(e.item, 'date-available', !isWeekend && !isOldDate && isServiceDate);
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
