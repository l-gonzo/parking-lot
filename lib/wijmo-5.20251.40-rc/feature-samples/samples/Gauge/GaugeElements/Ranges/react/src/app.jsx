import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as gauge from '@mescius/wijmo.gauge';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    const [showRanges, setShowRanges] = useState(true);
    const [rangesCount, setRangesCount] = useState(3);
    const itemsSource = useRef([0, 3, 4, 20, 50]);
    const gaugeRef = useRef(null);
    const initialized = useEvent((sender) => {
        gaugeRef.current = sender;
        gaugeRef.current.value = 50;
        createRanges();
    });
    const createRanges = () => {
        const g = gaugeRef.current;
        if (g) {
            const count = rangesCount;
            const colorMin = new wijmo.Color('red');
            const colorMax = new wijmo.Color('green');
            const span = (g.max - g.min) / count;
            g.ranges.clear();
            for (let i = 0; i < count; i++) {
                let rng = new gauge.Range(), color = wijmo.Color.interpolate(colorMin, colorMax, count > 1 ? i / (count - 1) : 0);
                rng.min = g.min + i * span;
                rng.max = rng.min + span;
                rng.color = color.toString();
                g.ranges.push(rng);
            }
        }
    };
    useEffect(() => {
        createRanges();
    }, [rangesCount]);
    const handleShowRangesChange = () => {
        setShowRanges(!showRanges);
    };
    const handleSelectedIndexChange = useEvent((sender) => {
        setRangesCount(sender.selectedItem);
    });
    return (<div className="container-fluid">
      <div className="row container">
        <div className="col-xs-6">
          <div className="form-check">
            <label date-for="showRanges" className="form-check-label">Show Ranges:</label>
            <input id="showRanges" type="checkbox" className="form-check-input" checked={showRanges} onChange={handleShowRangesChange}/>
          </div>
          <div className="form-group">
            <label date-for="ranges">Ranges:</label>
            <wjInput.ComboBox id="ranges" itemsSource={itemsSource.current} selectedItem={rangesCount} selectedIndexChanged={handleSelectedIndexChange}/>
          </div>
        </div>
        <div className="col-xs-6">
          <wjGauge.RadialGauge isReadOnly={false} hasShadow={false} showText="All" startAngle={-30} sweepAngle={240} showRanges={showRanges} thumbSize={20} min={0} max={100} initialized={initialized}>
            <wjGauge.Range wjProperty="pointer" thickness={0.25}/>
          </wjGauge.RadialGauge>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
