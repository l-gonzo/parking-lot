import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <wjGauge.LinearGauge isReadOnly={false} hasShadow={false} value={50} showRanges={true}>
        <wjGauge.Range wjProperty="pointer" thickness={0.5}/>
        <wjGauge.Range min={0} max={33} color="red"/>
        <wjGauge.Range min={33} max={66} color="yellow"/>
        <wjGauge.Range min={66} max={100} color="green"/>
      </wjGauge.LinearGauge>
      <wjGauge.RadialGauge isReadOnly={false} hasShadow={false} value={50} showRanges={true} showText="Value">
        <wjGauge.Range wjProperty="pointer" thickness={0.5}/>
        <wjGauge.Range min={0} max={33} color="red"/>
        <wjGauge.Range min={33} max={66} color="yellow"/>
        <wjGauge.Range min={66} max={100} color="green"/>
      </wjGauge.RadialGauge>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
