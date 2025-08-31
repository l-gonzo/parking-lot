import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    const [stackRanges, setStackRanges] = useState(true);
    const [value, setValue] = useState(0);
    const [ranges, setRanges] = useState([
        { max: 25, color: 'red' },
        { max: 50, color: 'purple' },
        { max: 75, color: 'orange' }
    ]);
    useEffect(() => {
        const timer = setInterval(() => {
            const i = Math.floor(Math.random() * ranges.length);
            let value = ranges[i].max + (4 * Math.random() - 2);
            value = Math.min(100, Math.max(0, value));
            ranges[i].max = value;
            setValue(value);
            setRanges([...ranges]);
        }, 100);
        return () => clearInterval(timer);
    }, []);
    const renderRanges = () => {
        return ranges.map(r => {
            return <wjGauge.Range max={r.max} color={r.color} key={r.max}/>;
        });
    };
    return (<div className="container-fluid">
      <div className="form-check">
        <label date-for="stackRanges" className="form-check-label">stackRanges:</label>
        <input id="stackRanges" type="checkbox" className="form-check-input" checked={stackRanges} onChange={() => setStackRanges(!stackRanges)}/>
      </div>
      <div className="gauges">
        <wjGauge.RadialGauge value={value} stackRanges={stackRanges}>
          {renderRanges()}
        </wjGauge.RadialGauge>
        <wjGauge.LinearGauge value={value} stackRanges={stackRanges}>
          {renderRanges()}
        </wjGauge.LinearGauge>
        <wjGauge.LinearGauge className="vertical" value={value} stackRanges={stackRanges} direction="Up">
          {renderRanges()}
        </wjGauge.LinearGauge>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
