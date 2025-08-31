import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [date, setDate] = useState(new Date());
    const todayRef = useRef(new Date());
    const lastServiceDateRef = useRef(new Date());
    useEffect(() => {
        date.setHours(17, 30, 0);
        init();
    }, []);
    const init = useEvent(() => {
        todayRef.current = new Date();
        todayRef.current.setHours(0, 0, 0, 0);
        const todayWeekday = todayRef.current.getDay();
        let shift;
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
        lastServiceDateRef.current = new Date();
        lastServiceDateRef.current.setHours(0, 0, 0, 0);
        lastServiceDateRef.current.setDate(lastServiceDateRef.current.getDate() + shift);
    });
    const formatDateTime = (value) => {
        return wijmo.Globalize.format(value, 'F');
    };
    const onValueChanged = useEvent((sender) => {
        if (sender.value) {
            setDate(sender.value);
        }
    });
    const onInitialized = useEvent((sender) => {
        sender.calendar.formatItem.addHandler((sender, e) => {
            const weekday = e.data.getDay();
            //
            const isWeekend = weekday == 0 || weekday == 6;
            wijmo.toggleClass(e.item, 'date-weekend', weekday == 0 || weekday == 6);
            const isOldDate = e.data < todayRef.current;
            wijmo.toggleClass(e.item, 'date-old', !isWeekend && isOldDate);
            //
            // is one of the first five working days
            const isServiceDate = e.data > todayRef.current && e.data <= lastServiceDateRef.current;
            wijmo.toggleClass(e.item, 'date-available', !isWeekend && !isOldDate && isServiceDate);
        });
    });
    return (<div className="container-fluid">
      <p>
        Five working days following the current date are considered as some service days and are marked by light green color.
      </p>
      <div className="form-group">
        <label htmlFor="theInputDateTime">InputDateTime:</label>
        <wjInput.InputDateTime id="theInputDateTime" value={date} initialized={onInitialized} valueChanged={onValueChanged}>
        </wjInput.InputDateTime>
      </div>
      <div>
        The current date/time is:<b>{formatDateTime(date)}</b>.
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
