import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
const initialDate = new Date();
initialDate.setHours(17, 30, 0);
function App() {
    const [date, setDate] = useState(initialDate);
    const onValueChanged = useEvent((s) => {
        setDate(s.value);
    });
    const formatDateTime = (value) => {
        return wijmo.Globalize.format(value, 'F');
    };
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="theInputDate">InputDate:</label>
        <wjInput.InputDate id="theInputDate" value={date} valueChanged={onValueChanged}>
        </wjInput.InputDate>
      </div>
      <div className="form-group">
        <label htmlFor="theInputTime">InputTime:</label>
        <wjInput.InputTime id="theInputTime" value={date} format="h:mm tt" min="9:00" max="17:00" step={30} isEditable={true} initialized={onValueChanged} valueChanged={onValueChanged}>
        </wjInput.InputTime>
      </div>
      <p>
        The current date/time is: <b>{formatDateTime(date)}</b>.
      </p>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
