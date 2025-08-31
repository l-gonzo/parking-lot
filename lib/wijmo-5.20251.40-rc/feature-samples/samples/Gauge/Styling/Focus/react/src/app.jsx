import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <wjGauge.LinearGauge isReadOnly={false} hasShadow={false} thumbSize={12} value={50}>
        <wjGauge.Range wjProperty="face" thickness={0.25}/>
        <wjGauge.Range wjProperty="pointer" thickness={0.25}/>
      </wjGauge.LinearGauge>
      <wjGauge.RadialGauge isReadOnly={false} hasShadow={false} showText="Value" thumbSize={6} value={50}>
        <wjGauge.Range wjProperty="face" thickness={0.05}/>
        <wjGauge.Range wjProperty="pointer" thickness={0.05}/>
      </wjGauge.RadialGauge>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
