import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [value, setValue] = useState(0);
    const onValueChanged = useEvent((sender) => {
        if (sender.value !== null) {
            setValue(sender.value);
        }
    });
    const initNumber = (inpNumber) => {
        inpNumber.value = null;
    };
    return (<main className="container-fluid">
      <p>
        For example, here is an InputNumber with default settings:
      </p>
      <div className="form-group">
        <label htmlFor="theNumber">InputNumber</label>
        <wjInput.InputNumber id="theNumber" value={value} valueChanged={onValueChanged}>
        </wjInput.InputNumber>
      </div>
      <div>
        The current value is <b>{value}</b>.
      </div>

      <hr />

      <p>
        By default, InputNumber values are required, so you can't delete the entire content of the control. If you
        want to enter a number that is optional, set the <b>isRequired</b> property to false:
      </p>
      <div className="form-group">
        <label htmlFor="theNumberNotRequired">Not Required</label>
        <wjInput.InputNumber id="theNumberNotRequired" isRequired={false} initialized={initNumber} placeholder="Your age (optional)">
        </wjInput.InputNumber>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
