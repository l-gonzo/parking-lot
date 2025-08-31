import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect } from 'react';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.input';
import './app.css';
import { events } from './data';
const tooltip = new wijmo.Tooltip();
function App() {
    const createMonthControl = (date) => {
        var _a;
        // create the calendar
        let month = wijmo.createElement('<div class="month"></div>'), cal = new wjInput.Calendar(month, {
            showHeader: false,
            selectionMode: 'None',
            value: date,
            formatItem: formatDayCell
        });
        cal.refresh();
        // disable changing months with the mouse wheel
        cal.removeEventListener(cal.hostElement, 'wheel');
        // add a custom header element
        let fmt = wijmo.format('<div class="month-header">' +
            '<div class="month-title">{header}</div>' +
            '<div class="month-status">{uptime}% uptime</div>' +
            '</div>', {
            header: wijmo.Globalize.format(date, 'MMMM yyyy'),
            uptime: getUptime()
        });
        let newHeader = wijmo.createElement(fmt);
        let hdr = cal.hostElement.querySelector('.wj-calendar-header');
        (_a = hdr === null || hdr === void 0 ? void 0 : hdr.parentElement) === null || _a === void 0 ? void 0 : _a.insertBefore(newHeader, hdr);
        // show only first letter of week day
        let cells = cal.hostElement.querySelectorAll('table tr.wj-header th');
        for (let i = 0; i < 7; i++) {
            const textContent = cells[i].textContent;
            cells[i].textContent = textContent ? textContent.substr(0, 1) : null;
        }
        return month;
    };
    // format the calendar cells to show events
    const formatDayCell = (sender, e) => {
        let event = getEvent(e.data), html = `<div>${e.data.getDate()}</div>`;
        html += event
            ? `<img alt="${event.type}" src="https://status.slack.com/img/v2/Table${event.type}.png"/>`
            : '';
        // format cell content
        e.item.innerHTML = html;
        // add tooltip to cell
        let tip = wijmo.format('<div class="event-tip event-type-{eventType}">' +
            '<div>{date:MMM d, yyyy}</div>' +
            '<div class="event">{eventMessage}</div>' +
            '</div>', {
            date: e.data,
            eventMessage: event ? event.msg : 'No incidents, outages, or maintenance.',
            eventType: event ? event.type.toLocaleLowerCase() : 'none'
        });
        tooltip.setTooltip(e.item, tip);
    };
    const getUptime = () => {
        let tm = [100, 99.75, 99.998, 99.98, 99.996, 99.93];
        return tm[Math.floor(Math.random() * tm.length)];
    };
    const getEvent = (date) => {
        for (let i = 0; i < events.length; i++) {
            if (wijmo.DateTime.sameDate(events[i].date, date)) {
                return events[i];
            }
        }
        return null;
    };
    useEffect(() => {
        // create the calendar
        let calendar = document.querySelector('#calendar');
        if (calendar) {
            for (let i = 0, start = new Date(); i < 12; i++) {
                let month = createMonthControl(wijmo.DateTime.addMonths(start, -i));
                calendar.appendChild(month);
            }
        }
    }, []);
    return (<main className="container-fluid">
      <div className="legend">
        <div><img alt="TableMaintenance" src="https://status.slack.com/img/v2/TableMaintenance.png"/> Maintenance</div>
        <div><img alt="TableIncident" src="https://status.slack.com/img/v2/TableIncident.png"/> Incident</div>
        <div><img alt="TableNotice" src="https://status.slack.com/img/v2/TableNotice.png"/> Notice</div>
        <div><img alt="TableOutage" src="https://status.slack.com/img/v2/TableOutage.png"/> Outage</div>
      </div>
      <div id="calendar" className="calendar"></div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
