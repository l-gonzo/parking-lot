import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import { Globalize, DateTime } from '@mescius/wijmo';
import { InputDateRange, InputNumber } from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [rangeStart, setRangeStart] = useState(new Date());
    const [rangeEnd, setRangeEnd] = useState(DateTime.addDays(new Date(), 2));
    const [predefinedRanges] = useState(getPredefinedRanges());
    const [closeOnSelection, setCloseOnSelection] = useState(true);
    const [monthCount, setMonthCount] = useState(2);
    const [weeksBefore, setWeeksBefore] = useState(0);
    const [weeksAfter, setWeeksAfter] = useState(0);
    const rangeEndChanged = useEvent((s) => {
        setRangeStart(s.value);
        setRangeEnd(s.rangeEnd);
    });
    const closeOnSelectionChanged = (e) => {
        setCloseOnSelection(e.target.checked);
    };
    const monthCountChanged = useEvent((s) => {
        setMonthCount(s.value);
    });
    const weeksBeforeChanged = useEvent((s) => {
        setWeeksBefore(s.value);
    });
    const weeksAfterChanged = useEvent((s) => {
        setWeeksAfter(s.value);
    });
    const formatDate = (date) => {
        return Globalize.format(date, 'd');
    };
    return (<main className="container-fluid">
      <div className="form-group">
        <label htmlFor="theInputDateRange">InputDateRange: </label>
        <InputDateRange id="theInputDateRange" alwaysShowCalendar={true} predefinedRanges={predefinedRanges} value={rangeStart} rangeEnd={rangeEnd} rangeEndChanged={rangeEndChanged} closeOnSelection={closeOnSelection} monthCount={monthCount} weeksBefore={weeksBefore} weeksAfter={weeksAfter} handleWheel={false}/>
      </div>
      <div className="params">
        <div>
          <label htmlFor="closeOnSelection">closeOnSelection</label>
          <input type="checkbox" id="closeOnSelection" checked={closeOnSelection} onChange={closeOnSelectionChanged}/>
        </div>
        <div>
          <label>monthCount</label>
          <InputNumber step={1} min={1} value={monthCount} valueChanged={monthCountChanged}/>
        </div>
        <div>
          <label>weeksBefore</label>
          <InputNumber step={1} min={0} value={weeksBefore} valueChanged={weeksBeforeChanged}/>
        </div>
        <div>
          <label>weeksAfter</label>
          <InputNumber step={1} min={0} value={weeksAfter} valueChanged={weeksAfterChanged}/>
        </div>
      </div>
      <div>
        The current date/time is:{' '}
        <b>
          from {formatDate(rangeStart)} to {formatDate(rangeEnd)}
        </b>
        .
      </div>
    </main>);
}
function getPredefinedRanges() {
    let dt = DateTime, now = new Date();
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
        'Last Month': [
            dt.monthFirst(dt.addMonths(now, -1)),
            dt.monthLast(dt.addMonths(now, -1)),
        ],
        'Next Month': [
            dt.monthFirst(dt.addMonths(now, +1)),
            dt.monthLast(dt.addMonths(now, +1)),
        ],
        // years
        'This Year': [dt.yearFirst(now), dt.yearLast(now)],
        'Last Year': [
            dt.addYears(dt.yearFirst(now), -1),
            dt.addYears(dt.yearLast(now), -1),
        ],
        'Next Year': [
            dt.addYears(dt.yearFirst(now), +1),
            dt.addYears(dt.yearLast(now), +1),
        ],
    };
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
