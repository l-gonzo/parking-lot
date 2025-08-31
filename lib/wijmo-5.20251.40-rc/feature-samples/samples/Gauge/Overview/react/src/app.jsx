import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div className="form-group">
        <label>Radial Gauge:</label>
        <wjGauge.RadialGauge min={0} max={100} value={75} isReadOnly={false} step={10}/>
      </div>
      <div className="form-group">
        <label>Linear Gauge:</label>
        <wjGauge.LinearGauge min={0} max={100} value={75} isReadOnly={false} step={10} showText="MinMax"/>
      </div>
      <div className="form-group">
        <label>Bullet Graph:</label>
        <wjGauge.BulletGraph min={0} max={100} value={75} target={60} bad={50} good={70} showText="MinMax"/>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
