import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [state, setState] = useState({
        thePhoneRawValue: '',
        theZipRawValue: '',
        theZip4RawValue: '',
        theSSNRawValue: ''
    });
    const onValueChanged = useEvent((sender) => {
        setState(Object.assign(Object.assign({}, state), { [sender.hostElement.id + 'RawValue']: sender.rawValue }));
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="theSSN">Social Security Number</label>
        <wjInput.InputMask id="theSSN" mask="000-00-0000" valueChanged={onValueChanged}>
        </wjInput.InputMask>
        {state.theSSNRawValue
            ? <span> rawValue: {state.theSSNRawValue}</span>
            : null}
      </div>
      <div className="form-group">
        <label htmlFor="theZip">Zip Code</label>
        <wjInput.InputMask id="theZip" mask="00000" valueChanged={onValueChanged}>
        </wjInput.InputMask>
        {state.theZipRawValue
            ? <span> rawValue: {state.theZipRawValue}</span>
            : null}
      </div>
      <div className=" form-group">
        <label htmlFor="theZip4">Zip+4 Code</label>
        <wjInput.InputMask id="theZip4" mask="00000-0000" valueChanged={onValueChanged}>
        </wjInput.InputMask>
        {state.theZip4RawValue
            ? <span> rawValue: {state.theZip4RawValue}</span>
            : null}
      </div>
      <div className="form-group">
        <label htmlFor="thePhone">Phone Number</label>
        <wjInput.InputMask id="thePhone" mask="(999) 000-0000" valueChanged={onValueChanged}>
        </wjInput.InputMask>
        {state.thePhoneRawValue
            ? <span> rawValue: {state.thePhoneRawValue}</span>
            : null}
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
