import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    const [tickWidth, setTickWidth] = useState(2);
    const [tickSpacing, setTickSpacing] = useState(10);
    const [showTicks, setShowTicks] = useState(true);
    const [tickColor, setTickColor] = useState('white');
    const handleTickSpacingChange = useEvent((sender) => {
        if (sender.value) {
            setTickSpacing(sender.value);
        }
    });
    const handleTickWidthChange = useEvent((sender) => {
        if (sender.value) {
            const node = document.querySelector('.wj-ticks');
            node.style.strokeWidth = sender.value.toString();
            setTickWidth(sender.value);
        }
    });
    const handleTickColorChange = useEvent((sender) => {
        if (sender.value) {
            const node = document.querySelector('.wj-ticks');
            node.style.stroke = sender.value.toString();
            setTickColor(sender.value);
        }
    });
    const handleShowTicksChange = () => {
        setShowTicks(!showTicks);
    };
    const initGauge = (ctl) => {
        ctl.value = 50;
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <div className="form-check">
            <label data-for="showTicks" className="form-check-label">Tickmarks:</label>
            <input id="showTicks" type="checkbox" checked={showTicks} className="form-check-input" onChange={handleShowTicksChange}/>
          </div>
          <div className="form-group">
            <label data-for="tickSpacing">Spacing:</label>
            <wjInput.InputNumber id="tickSpacing" min={0} max={100} step={5} format="n0" value={tickSpacing} valueChanged={handleTickSpacingChange}/>
          </div>
          <div className="form-group">
            <label data-for="tickWidth">Width:</label>
            <wjInput.InputNumber id="tickWidth" min={0} max={5} step={0.25} format="n1" value={tickWidth} valueChanged={handleTickWidthChange}/>
          </div>
          <div className="form-group">
            <label data-for="tickColor">Color:</label>
            <wjInput.InputColor id="tickColor" value={tickColor} valueChanged={handleTickColorChange}/>
          </div>
        </div>
        <div className="col-xs-6">
          <wjGauge.RadialGauge initialized={initGauge} isReadOnly={false} hasShadow={false} showText="All" tickColor={tickColor} showTicks={showTicks} tickSpacing={tickSpacing} startAngle={-30} sweepAngle={240}>
            <wjGauge.Range wjProperty="pointer" thickness={0.5}/>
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
