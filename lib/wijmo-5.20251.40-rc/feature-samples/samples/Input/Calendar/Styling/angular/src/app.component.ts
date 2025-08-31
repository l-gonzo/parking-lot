import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
//
import '@angular/compiler';
import { Component, enableProdMode, ViewChild, OnInit, Inject, ɵresolveComponentResources } from '@angular/core';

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
export class AppComponent implements OnInit {
  private _holidays: { [key: string]: string };
  @ViewChild('theCalendar', { static: true }) theCalendar: input.Calendar;
  //
  constructor(@Inject(DataService) private dataService: DataService) {
    this._holidays = dataService.getHolidays();
  }
  //
  ngOnInit() {
    this.theCalendar.invalidate();
  }
  //
  formatItem(e: input.FormatItemEventArgs) {
    // apply styles to weekends and holidays
    let weekday = e.data.getDay(),
      holiday = this._getHoliday(e.data);
    //
    wijmo.toggleClass(e.item, 'date-weekend', weekday == 0 || weekday == 6);
    wijmo.toggleClass(e.item, 'date-holiday', holiday != null);
    e.item.title = holiday;
  }
  //
  // gets the holiday for a given date
  private _getHoliday(date: Date) {
    let day = date.getDate(),
      month = date.getMonth() + 1,
      holiday = this._holidays[month + '/' + day];
    //
    if (!holiday) {
      let weekDay = date.getDay(),
        weekNum = Math.floor((day - 1) / 7) + 1;
      holiday = this._holidays[month + '/' + weekNum + '/' + weekDay];
    }
    //
    return holiday;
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
