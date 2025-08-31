import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    return (<main className="container-fluid">
      {['d', 'D', 'M', 'd/M/yy', 'MMMM dd, yyyy'].map(function (fmt, index) {
            return <div className="form-group" key={index}>
          <label htmlFor={'theInputDateF' + index}>{fmt}:</label>
          <wjInput.InputDate id={'theInputDateF' + index} format={fmt}></wjInput.InputDate>
        </div>;
        })}
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
