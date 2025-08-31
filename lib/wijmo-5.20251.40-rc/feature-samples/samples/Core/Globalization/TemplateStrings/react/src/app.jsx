import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wijmo from '@mescius/wijmo';
function App() {
    const format1 = () => {
        let msg = wijmo.format('Welcome {name}! You have {miles:n0} miles in your account.', {
            name: 'Joe',
            miles: 2332123
        });
        alert(msg);
    };
    const format2 = () => {
        let msg = wijmo.format('{name}, thanks for being a customer since {date:D}.', {
            name: 'Joe',
            date: new Date()
        });
        alert(msg);
    };
    return (<div className="container-fluid">
      <button className="btn btn-default" onClick={format1}>Show First Result</button>
      <button className="btn btn-default" onClick={format2}>Show Second Result</button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
