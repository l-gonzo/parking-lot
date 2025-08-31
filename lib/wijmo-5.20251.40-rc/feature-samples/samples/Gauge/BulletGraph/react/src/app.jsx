import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
import { data } from './data';
function App() {
    const renderTableRows = () => {
        return data.map((item) => (<tr key={item.heading}>
        <td>
          <div className="heading">{item.heading}</div>
          <div className="sub">{item.sub}</div>
        </td>
        <td>
          {item.actual < item.target ? <span className="glyphicon glyphicon-thumbs-down warning"></span> : null}
        </td>
        <td>
          <wjGauge.BulletGraph value={item.actual} target={item.target} max={item.max} bad={item.bad} good={item.good}/>
        </td>
        <td>
          <div className="max">{item.max}</div>
        </td>
      </tr>));
    };
    return (<div className="container-fluid">
      <div id="dashboard">
        <table>
          <tbody>
            {renderTableRows()}
          </tbody>
        </table>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
