import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="theSSN">Social Security Number </label>
        <wjInput.InputMask id="theSSN" mask="000-00-0000" promptChar="*"/>
      </div>
      <div className="form-group">
        <label htmlFor="theZip">Zip Code </label>
        <wjInput.InputMask id="theZip" mask="00000" promptChar="^"/>
      </div>
      <div className=" form-group">
        <label htmlFor="theZip4">Zip+4 Code </label>
        <wjInput.InputMask id="theZip4" mask="00000-0000" promptChar="#"/>
      </div>
      <div className="form-group">
        <label htmlFor="thePhone">Phone Number </label>
        <wjInput.InputMask id="thePhone" mask="(999) 000-0000" promptChar=" "/>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
