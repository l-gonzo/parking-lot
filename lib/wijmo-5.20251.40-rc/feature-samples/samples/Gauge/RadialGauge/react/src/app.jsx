import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState, useRef, useEffect } from 'react';
import useEvent from 'react-use-event-hook';
import { InputNumber } from '@mescius/wijmo.react.input';
import { RadialGauge, Range } from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    const [startAngle, setStartAngle] = useState(0);
    const [sweepAngle, setSweepAngle] = useState(180);
    const [autoScale, setAutoScale] = useState(true);
    const valueInpRef = useRef(null);
    const rGaugeRef = useRef(null);
    const valChanged = (newValue) => {
        if (!valueInpRef.current) {
            return;
        }
        valueInpRef.current.control.value = newValue;
        rGaugeRef.current.control.value = newValue;
    };
    useEffect(() => {
        valChanged(75);
    }, []);
    const handleStartAngleChange = useEvent((s) => {
        setStartAngle(s.value);
    });
    const handleSweepAngleChange = useEvent((s) => {
        setSweepAngle(s.value);
    });
    const handleAutoScaleChange = (e) => {
        setAutoScale(e.target.checked);
    };
    const handleValueChange = useEvent((s) => {
        valChanged(s.value);
    });
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <div className="form-group">
            <label data-for="value">value:</label>
            <InputNumber id="value" ref={valueInpRef} min={0} max={100} step={5} valueChanged={handleValueChange}/>
          </div>
          <div className="form-group">
            <label data-for="startAngle">startAngle:</label>
            <InputNumber id="startAngle" step={10} min={-360} max={360} value={startAngle} valueChanged={handleStartAngleChange}/>
          </div>

          <div className="form-group">
            <label data-for="sweepAngle">sweepAngle:</label>
            <InputNumber id="sweepAngle" step={10} min={-360} max={360} value={sweepAngle} valueChanged={handleSweepAngleChange}/>
          </div>
          <div className="form-check">
            <label htmlFor="autoScale" className="form-check-label">autoScale:</label>
            <input id="autoScale" type="checkbox" className="form-check-input" checked={autoScale} onChange={handleAutoScaleChange}/>
          </div>
        </div>
        <div className="col-xs-6">
          <div className="gauge-holder">
            <RadialGauge ref={rGaugeRef} isReadOnly={false} min={0} max={100} step={5} showRanges={false} startAngle={startAngle} sweepAngle={sweepAngle} autoScale={autoScale} valueChanged={(s) => valChanged(s.value)}>
              <Range min={0} max={33} color="red"/>
              <Range min={33} max={66} color="yellow"/>
              <Range min={66} max={100} color="green"/>
            </RadialGauge>
          </div>
        </div>
      </div>
    </div>);
}
;
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
