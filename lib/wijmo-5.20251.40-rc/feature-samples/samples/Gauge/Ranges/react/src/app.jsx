import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState, useRef, useEffect } from 'react';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    const [showRanges, setShowRanges] = useState(true);
    const [radThickness, setRadThickness] = useState(0.2);
    const [linThickness, setLinThickness] = useState(0.4);
    const radialGaugeValue = useRef(null);
    const linearGaugeValue = useRef(null);
    const valChanged = (newValue) => {
        if (!radialGaugeValue.current) {
            return;
        }
        radialGaugeValue.current.value = newValue;
        linearGaugeValue.current.value = newValue;
    };
    useEffect(() => {
        valChanged(75);
    }, []);
    const onValueChanged = (type) => {
        valChanged(type === 'RadialGauge' ? radialGaugeValue.current.value : linearGaugeValue.current.value);
    };
    const setThickness = () => {
        setShowRanges(!showRanges);
        setRadThickness(!showRanges ? 0.2 : 1);
        setLinThickness(!showRanges ? 0.4 : 1);
    };
    return (<div className="container-fluid">
      <div className="form-check">
        <label date-for="showRanges" className="form-check-label">
          showRanges:
        </label>
        <input id="showRanges" type="checkbox" className="form-check-input" checked={showRanges} onChange={setThickness}/>
      </div>
      <wjGauge.RadialGauge min={0} max={100} isReadOnly={false} step={10} initialized={(control) => (radialGaugeValue.current = control)} showRanges={showRanges} valueChanged={() => onValueChanged('RadialGauge')}>
        <wjGauge.Range wjProperty="pointer" thickness={radThickness} color="black"/>
        <wjGauge.Range name="low" min={0} max={25} color="rgba(255,0,0,0.4)"/>
        <wjGauge.Range name="med" min={25} max={50} color="rgba(255,255,0,0.4)"/>
        <wjGauge.Range name="high" min={50} max={75} color="rgba(255,125,0,0.4)"/>
        <wjGauge.Range name="top" min={75} max={100} color="rgba(0,255,0,0.4)"/>
      </wjGauge.RadialGauge>
      <wjGauge.LinearGauge min={0} max={100} isReadOnly={false} step={10} initialized={(control) => (linearGaugeValue.current = control)} showRanges={showRanges} valueChanged={() => onValueChanged('LinearGauge')}>
        <wjGauge.Range wjProperty="pointer" thickness={linThickness} color="black"/>
        <wjGauge.Range name="low" min={0} max={25} color="rgba(255,0,0,0.4)"/>
        <wjGauge.Range name="med" min={25} max={50} color="rgba(255,255,0,0.4)"/>
        <wjGauge.Range name="high" min={50} max={75} color="rgba(255,125,0,0.4)"/>
        <wjGauge.Range name="top" min={75} max={100} color="rgba(0,255,0,0.4)"></wjGauge.Range>
      </wjGauge.LinearGauge>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
