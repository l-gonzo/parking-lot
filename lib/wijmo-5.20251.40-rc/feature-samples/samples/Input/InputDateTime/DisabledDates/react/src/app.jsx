import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const d = new Date();
    d.setHours(17, 30, 0);
    const [date, setDate] = useState(d);
    const formatDateTime = (value) => {
        return wijmo.Globalize.format(value, 'F');
    };
    const onValueChanged = useEvent((sender) => {
        setDate(sender.value);
    });
    // disable weekends
    const validate = useEvent((date) => {
        const weekday = date.getDay();
        return weekday != 0 && weekday != 6;
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="theInputDateTime">InputDateTime:</label>
        <wjInput.InputDateTime id="theInputDateTime" value={date} valueChanged={onValueChanged} itemValidator={validate}>
        </wjInput.InputDateTime>
        <span> (weekends are disabled)</span>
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
