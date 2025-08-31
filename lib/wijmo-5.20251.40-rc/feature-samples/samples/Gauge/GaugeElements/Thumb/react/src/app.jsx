import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    const [color, setColor] = useState('#0085c7');
    const [thumbSize, setThumbSize] = useState(20);
    const handleColorChange = useEvent((sender) => {
        setColor(sender.value);
    });
    const handleThumbSizeChange = useEvent((sender) => {
        setThumbSize(sender.value);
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
            <label date-for="thumbSize">Thumb Size:</label>
            <wjInput.InputNumber id="thumbSize" min={0} max={50} step={5} format="n0" value={thumbSize} valueChanged={handleThumbSizeChange}/>
          </div>
        </div>
        <div className="col-xs-6">
          <wjGauge.RadialGauge initialized={initGauge} isReadOnly={false} hasShadow={false} showText="All" startAngle={-30} sweepAngle={240} thumbSize={thumbSize}>
            <wjGauge.Range wjProperty="pointer" thickness={0.15} color={color}/>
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
