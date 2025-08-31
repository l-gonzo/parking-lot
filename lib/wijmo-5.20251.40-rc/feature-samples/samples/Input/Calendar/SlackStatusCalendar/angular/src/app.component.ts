import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
//
import * as wijmo from '@mescius/wijmo';
import * as input from '@mescius/wijmo.input';
//
import '@angular/compiler';
import { Component, Inject, enableProdMode, OnInit, ɵresolveComponentResources } from '@angular/core';

import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { WjInputModule } from '@mescius/wijmo.angular2.input';
import { DataService, TCalendarEvent } from './app.data';
//
@Component({
  standalone: true,
  providers: [DataService],
  imports: [WjInputModule, BrowserModule],
  selector: 'app-component',
  templateUrl: 'src/app.component.html',
})
export class AppComponent implements OnInit {
  private _events: TCalendarEvent[];
  private _tooltip: wijmo.Tooltip;

  constructor(@Inject(DataService) private dataService: DataService) {
    // create the events to show on our calendar
    this._events = dataService.getEvents();
    this._tooltip = new wijmo.Tooltip();
  }

  ngOnInit() {
    // create the calendar
    let calendar = document.querySelector('#calendar');
    //
    for (let i = 0, start = new Date(); i < 12; i++) {
      let month = this._createMonthControl(wijmo.DateTime.addMonths(start, -i));
      calendar.appendChild(month);
    }
  }

  // create a month
  private _createMonthControl(date: Date) {
    // create the calendar
    let month = wijmo.createElement('<div class="month"></div>'),
      cal = new input.Calendar(month, {
        showHeader: false,
        selectionMode: 'None',
        value: date,
        formatItem: this._formatDayCell.bind(this),
      });
    cal.refresh();

    // disable changing months with the mouse wheel
    cal.removeEventListener(cal.hostElement, 'wheel');

    // add a custom header element
    let fmt = wijmo.format(
      '<div class="month-header">' +
        '<div class="month-title">{header}</div>' +
        '<div class="month-status">{uptime}% uptime</div>' +
        '</div>',
      {
        header: wijmo.Globalize.format(date, 'MMMM yyyy'),
        uptime: this._getUptime(),
      },
    );
    let newHeader = wijmo.createElement(fmt);
    let hdr = cal.hostElement.querySelector('.wj-calendar-header');
    hdr.parentElement.insertBefore(newHeader, hdr);

    // show only first letter of week day
    let cells = cal.hostElement.querySelectorAll('table tr.wj-header th');
    for (let i = 0; i < 7; i++) {
      cells[i].textContent = cells[i].textContent.substr(0, 1);
    }
    //
    return month;
  }

  // format the calendar cells to show events
  private _formatDayCell(sender: input.Calendar, e: input.FormatItemEventArgs) {
    let event = this._getEvent(e.data),
      html = `<div>${e.data.getDate()}</div>`;
    html += event ? `<img alt="${event.type}" src="https://status.slack.com/img/v2/Table${event.type}.png"/>` : '';

    // format cell content
    e.item.innerHTML = html;

    // add tooltip to cell
    let tip = wijmo.format(
      '<div class="event-tip event-type-{eventType}">' +
        '<div>{date:MMM d, yyyy}</div>' +
        '<div class="event">{eventMessage}</div>' +
        '</div>',
      {
        date: e.data,
        eventMessage: event ? event.msg : 'No incidents, outages, or maintenance.',
        eventType: event ? event.type.toLocaleLowerCase() : 'none',
      },
    );
    this._tooltip.setTooltip(e.item, tip);
  }
  private _getUptime() {
    let tm = [100, 99.75, 99.998, 99.98, 99.996, 99.93];
    return tm[Math.floor(Math.random() * tm.length)];
  }
  private _getEvent(date: Date): TCalendarEvent {
    for (let i = 0; i < this._events.length; i++) {
      if (wijmo.DateTime.sameDate(this._events[i].date, date)) {
        return this._events[i];
      }
    }
    return null;
  }
}

enableProdMode();

// Resolve resources (templateUrl, styleUrls etc), After resolution all URLs have been converted into `template` strings.
ɵresolveComponentResources(fetch).then(() => {
  // Bootstrap application
  bootstrapApplication(AppComponent).catch((err) => console.error(err));
});
