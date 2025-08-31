import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { getHoliday } from './data';
function App() {
    const [value, setValue] = useState();
    const onInitialized = useEvent((sender) => {
        setValue(sender.value);
        sender.calendar.formatItem.addHandler((sender, e) => {
            let weekday = e.data.getDay(), holiday = getHoliday(e.data);
            wijmo.toggleClass(e.item, 'date-weekend', weekday == 0 || weekday == 6);
            wijmo.toggleClass(e.item, 'date-holiday', holiday != null);
            e.item.title = holiday || '';
        });
    });
    const validator = useEvent((date) => {
        return (date.getDay() % 6 != 0) && !getHoliday(date);
    });
    const formatDateTime = (value) => {
        return wijmo.Globalize.format(value, 'D');
    };
    const onValueChanged = useEvent((sender) => {
        setValue(sender.value);
    });
    return (<main className="container-fluid">
      <wjInput.InputDate itemValidator={validator} initialized={onInitialized} valueChanged={onValueChanged}/>
      <div>
        The current date is <b>{formatDateTime(value)}</b>.
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
