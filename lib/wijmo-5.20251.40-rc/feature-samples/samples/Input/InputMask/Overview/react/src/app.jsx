import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { InputMask } from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [overwrite, setOverwrite] = useState(false);
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="theSSN">Social Security Number</label>
        <InputMask id="theSSN" mask="000-00-0000" overwriteMode={overwrite}/>
      </div>

      <div className="form-group">
        <label htmlFor="theZip">Zip Code</label>
        <InputMask id="theZip" mask="00000" overwriteMode={overwrite}/>
      </div>

      <div className=" form-group">
        <label htmlFor="theZip4">Zip+4 Code</label>
        <InputMask id="theZip4" mask="00000-0000" overwriteMode={overwrite}/>
      </div>

      <div className="form-group">
        <label htmlFor="thePhone">Phone Number</label>
        <InputMask id="thePhone" mask="(999) 000-0000" overwriteMode={overwrite}/>
      </div>

      <p>
        By default, typing into the <b>InputMask</b> inserts text at the cursor position.
        In some cases, you may want to overwrite the text instead.<br />
        Click the checkbox below to see the difference:
      </p>

      <label>
        Enable Overwrite{' '}
        <input type="checkbox" defaultChecked={false} onChange={(e) => setOverwrite(e.target.checked)}/>
      </label>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
