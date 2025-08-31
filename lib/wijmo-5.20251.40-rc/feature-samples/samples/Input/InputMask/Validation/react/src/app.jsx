import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [clearIncomplete, setClearIncomplete] = useState(true);
    const validateMask = useEvent((ctrl) => {
        wijmo.toggleClass(ctrl.hostElement, 'state-invalid', !ctrl.maskFull);
    });
    const lostFocus = useEvent((ctrl) => {
        if (!ctrl.maskFull && !ctrl.isRequired && clearIncomplete) {
            ctrl.value = '';
        }
    });
    const updateClearIncompleteStatus = (target) => {
        setClearIncomplete(target.checked);
    };
    return (<div className="container-fluid">
      <div className="form-check">
        <label htmlFor="clearIncomplete" className="form-check-label">Clear Incomplete:</label>
        <input id="clearIncomplete" className="form-check-input" defaultChecked={true} type="checkbox" onChange={(e) => { updateClearIncompleteStatus(e.target); }}/>
      </div>
      <wjInput.InputMask placeholder="SSN" mask="000-00-0000" isRequired={false} valueChanged={validateMask} lostFocus={lostFocus} value="">
      </wjInput.InputMask>
      <wjInput.InputMask placeholder="Zip Code" mask="00000" isRequired={false} valueChanged={validateMask} lostFocus={lostFocus} value="">
      </wjInput.InputMask>
      <wjInput.InputMask placeholder="Zip Code + 4" mask="00000-0000" isRequired={false} valueChanged={validateMask} lostFocus={lostFocus} value="">
      </wjInput.InputMask>
      <wjInput.InputMask placeholder="Phone Number" mask="(999) 000-0000" isRequired={false} valueChanged={validateMask} lostFocus={lostFocus} value="">
      </wjInput.InputMask>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
