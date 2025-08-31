import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { glbz } from '@mescius/wijmo';
function App() {
    const [result1, setResult1] = useState('');
    const [result2, setResult2] = useState('');
    const format1 = () => {
        setResult1(glbz `Today is ${new Date()}:d, and PI is ${Math.PI}:n4.`);
    };
    const format2 = () => {
        setResult2(glbz `Today is‌ ${new Date()}:'dddd, MMMM dd'.`);
    };
    return (<div className="container-fluid">
      <p>Click the button below to evaluate this template literal using Wijmo's
        <b>glbz</b> tag function that formats numbers and dates using Wijmo's
        <b>Globalize</b> class:
      </p>
      <pre>glbz`Today is $‌{'{'}new Date(){'}'}:d, and PI is $‌{'{'}Math.PI{'}'}:n4.`</pre>
      <button id="btn1" className="btn btn-default" onClick={format1}>
        Show Result
      </button>
      <pre id="result1">{result1}</pre>
      <p>
        This example shows how you can use quoted format strings for dates and times:
      </p>
      <pre>glbz`Today is‌ ${'{'}new Date(){'}'}:'dddd, MMMM dd'.\`</pre>
      <button id="btn2" className="btn btn-default" onClick={format2}>
        Show Result
      </button>
      <pre id="result2">{result2}</pre>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
