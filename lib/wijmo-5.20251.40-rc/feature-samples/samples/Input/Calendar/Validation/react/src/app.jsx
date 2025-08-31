import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { holidays } from './data';
function App() {
    const [value, setValue] = useState();
    const initCalendar = useEvent((sender) => {
        setValue(sender.value);
    });
    const formatItem = useEvent((sender, e) => {
        // apply styles to weekends and holidays
        let weekday = e.data.getDay(), holiday = getHoliday(e.data);
        wijmo.toggleClass(e.item, 'date-weekend', weekday == 0 || weekday == 6);
        wijmo.toggleClass(e.item, 'date-holiday', holiday != null);
        e.item.title = holiday || '';
    });
    const validator = useEvent((date) => {
        return (date.getDay() % 6 != 0) && !getHoliday(date);
    });
    // gets the holiday for a given date
    const getHoliday = (date) => {
        let day = date.getDate(), month = date.getMonth() + 1, holiday = holidays[(month + '/' + day)];
        //
        if (!holiday) {
            let weekDay = date.getDay(), weekNum = Math.floor((day - 1) / 7) + 1;
            holiday = holidays[(month + '/' + weekNum + '/' + weekDay)];
        }
        //
        return holiday;
    };
    const formatDate = (time) => {
        if (time) {
            return wijmo.Globalize.format(time, 'D');
        }
    };
    const onValueChanged = useEvent((sender) => {
        setValue(sender.value);
    });
    return (<main className="container-fluid">
      <wjInput.Calendar initialized={initCalendar} formatItem={formatItem} itemValidator={validator} valueChanged={onValueChanged}>
      </wjInput.Calendar>
      <div>
        The current date is <b>{formatDate(value)}</b>.
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
