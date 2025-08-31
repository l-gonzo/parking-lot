import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [color, setColor] = useState('#000000');
    const [thickness, setThickness] = useState(1);
    const handleColorChange = useEvent((sender) => {
        setColor(sender.value);
    });
    const handleThicknessChange = useEvent((sender) => {
        setThickness(sender.value === null ? 1 : sender.value);
    });
    const initGauge = (ctl) => {
        ctl.value = 50;
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <div className="form-group">
            <label date-for="color">Color:</label>
            <wjInput.InputColor id="color" value={color} valueChanged={handleColorChange}/>
          </div>
          <div className="form-group">
            <label date-for="thickness">Thickness:</label>
            <wjInput.InputNumber id="thickness" min={0} max={1} step={0.1} format="n2" value={thickness} valueChanged={handleThicknessChange}/>
          </div>
        </div>
        <div className="col-xs-6">
          <wjGauge.RadialGauge initialized={initGauge} isReadOnly={false} hasShadow={false} showText="All" startAngle={-30} sweepAngle={240}>
            <wjGauge.Range wjProperty="pointer" color={color} thickness={thickness}/>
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
