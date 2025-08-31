import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [value, setValue] = useState(null);
    const fixedDate = new Date('2011-11-08');
    const [preserveNavigation, setpreserveNavigation] = useState(true);
    const onInitialized = useEvent((sender) => {
        setValue(sender.value);
    });
    const formatDateTime = (value) => {
        if (value) {
            return wijmo.Globalize.format(value, 'D');
        }
    };
    const onValueChanged = useEvent((sender) => {
        setValue(sender.value);
    });
    const onCheckedChanged = useEvent(() => {
        setpreserveNavigation(!preserveNavigation);
    });
    return (<main className="container-fluid">
      <p>
        For example, here is an InputDate with default settings:
      </p>
      <div className="form-group">
        <label htmlFor="theDate">InputDate</label>
        <wjInput.InputDate id="theDate" initialized={onInitialized} preserveCalendarNavigation={preserveNavigation} valueChanged={onValueChanged}>
        </wjInput.InputDate>
      </div>
      <div>
          <input id="theDatePCN" type="checkbox" checked={preserveNavigation} onChange={onCheckedChanged}/>
          <span>Uncheck to always show selected date when dropdown calendar is reopened after 
              navigating to a different month. This sets the <b>preserveCalendarNavigation</b> property to false</span>. 
              By default, it is true.
      </div>
      <br />
      <div>
        The current date is <b>{formatDateTime(value)}</b>.
      </div>

      <hr />

      <p>
        By default, InputDate values are required, so you can't delete the entire content of the control. If you
        want to enter dates that are optional, set the <b>isRequired</b> property to false:
      </p>
      <div className="form-group">
        <label htmlFor="theDateNotRequired">Not Required</label>
        <wjInput.InputDate id="theDateNotRequired" isRequired={false} value={null} placeholder="Your birth date (optional)">
        </wjInput.InputDate>
      </div>
      <hr />
      <p>
        By default, InputDate control is enabled and modifiable. If you want to prevent the control to be modifiable,
        set the <b>isReadOnly</b> property to true. Or to make the control disabled entirely,
        set the <b>isDisabled</b> property to true. In both cases it is recommended to hide the DropDown button by
        setting <b>showDropDownButton</b> property to false:
      </p>
      <div className="form-group">
        <label htmlFor="theDateReadOnly">ReadOnly</label>
        <wjInput.InputDate id="theDateReadOnly" isReadOnly={true} showDropDownButton={false} value={fixedDate}>
        </wjInput.InputDate>
      </div>
      <div className="form-group">
        <label htmlFor="theDateDisabled">Disabled</label>
        <wjInput.InputDate id="theDateDisabled" isDisabled={true} showDropDownButton={false} value={fixedDate}>
        </wjInput.InputDate>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
