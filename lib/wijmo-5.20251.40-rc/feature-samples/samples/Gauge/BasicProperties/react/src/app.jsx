import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState, useRef, useEffect } from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
const comboSource = ['None', 'Value', 'MinMax', 'All'];
function App() {
    const [min, setMin] = useState(0);
    const [max, setMax] = useState(100);
    const [step, setStep] = useState(1);
    const [showText, setShowText] = useState('None');
    const [isReadOnly, setIsReadOnly] = useState(true);
    const [isAnimated, setIsAnimated] = useState(true);
    const valueInpRef = useRef(null);
    const rGaugeRef = useRef(null);
    const lGaugeRef = useRef(null);
    const bgGaugeRef = useRef(null);
    const props = {
        min,
        max,
        step,
        showText,
        isReadOnly,
        isAnimated,
    };
    const valChanged = (newValue) => {
        if (!valueInpRef.current) {
            return;
        }
        valueInpRef.current.control.value = newValue;
        rGaugeRef.current.control.value = newValue;
        lGaugeRef.current.control.value = newValue;
        bgGaugeRef.current.control.value = newValue;
    };
    useEffect(() => {
        valChanged(75);
    }, []);
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <div className="form-group">
            <label htmlFor="min">min:</label>
            <wjInput.InputNumber id="min" step={10} value={min} valueChanged={(s) => setMin(s.value)}/>
          </div>
          <div className="form-group">
            <label htmlFor="max">max:</label>
            <wjInput.InputNumber id="max" step={10} value={max} valueChanged={(s) => setMax(s.value)}/>
          </div>
          <div className="form-group">
            <label htmlFor="value">value:</label>
            <wjInput.InputNumber ref={valueInpRef} id="value" step={10} valueChanged={(s) => valChanged(s.value)}/>
          </div>
          <div className="form-group">
            <label htmlFor="showText">showText:</label>
            <wjInput.ComboBox id="showText" text={showText} itemsSource={comboSource} selectedIndexChanged={(s) => setShowText(s.selectedValue)}/>
          </div>
          <div className="form-check">
            <label htmlFor="isReadOnly">isReadOnly:</label>
            <input id="isReadOnly" type="checkbox" className="form-check-input" checked={isReadOnly} onChange={() => setIsReadOnly(!isReadOnly)}/>
          </div>
          <div className="form-group">
            <label htmlFor="step">step:</label>
            <wjInput.InputNumber id="step" min={1} step={1} value={step} valueChanged={(s) => setStep(s.value)}/>
          </div>
          <div className="form-check">
            <label htmlFor="isAnimated">isAnimated:</label>
            <input id="isAnimated" type="checkbox" className="form-check-input" checked={isAnimated} onChange={() => setIsAnimated(!isAnimated)}/>
          </div>
        </div>
        <div className="col-xs-6">
          <wjGauge.RadialGauge ref={rGaugeRef} {...props} valueChanged={(s) => valChanged(s.value)}/>
          <wjGauge.LinearGauge ref={lGaugeRef} {...props} valueChanged={(s) => valChanged(s.value)}/>
          <wjGauge.BulletGraph ref={bgGaugeRef} {...props} target={60} good={70} bad={50} valueChanged={(s) => valChanged(s.value)}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
