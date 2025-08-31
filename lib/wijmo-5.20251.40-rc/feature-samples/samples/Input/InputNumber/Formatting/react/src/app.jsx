import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    return (<main className="container-fluid">
      {['n0', 'n2', 'c0', 'c2', 'p0', 'p2'].map(function (fmt, index) {
            return <div key={index} className="form-group">
            <label htmlFor="{'theInputNumberF'+index}">{fmt}:</label>
            <wjInput.InputNumber id={'theInputNumberF' + index} format={fmt}>
            </wjInput.InputNumber>
          </div>;
        })}
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
