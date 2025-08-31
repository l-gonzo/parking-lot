import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import * as wijmo from '@mescius/wijmo';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
function App() {
    const [theColor, setTheColor] = useState(new wijmo.Color('grey'));
    const panelRef = useRef(null);
    const rgb = useRef({
        r: null,
        g: null,
        b: null
    });
    const updateColor = (type) => {
        theColor[type] = rgb.current[type].value;
        if (panelRef.current) {
            panelRef.current.style.backgroundColor = theColor.toString();
        }
    };
    const initGauge = (s, type) => {
        rgb.current[type] = s;
        const g = s;
        const color = s.hostElement.id;
        g.isReadOnly = false;
        g.thumbSize = 10;
        g.hasShadow = false;
        g.min = 0;
        g.max = 255;
        g.step = 5;
        g.showTicks = true;
        g.tickSpacing = 25;
        g.face.thickness = 0.2;
        g.pointer.thickness = 0.3;
        g.pointer.color = color;
        g.hostElement.style.color = color;
        s.value = theColor[type];
    };
    return (<div className="container-fluid">
      <div id="thePanel" ref={panelRef} style={{ background: theColor.toString() }}/>
      <wjGauge.LinearGauge id="red" initialized={(s) => initGauge(s, "r")} valueChanged={() => updateColor("r")}/>
      <wjGauge.LinearGauge id="green" initialized={(s) => initGauge(s, "g")} valueChanged={() => updateColor("g")}/>
      <wjGauge.LinearGauge id="blue" initialized={(s) => initGauge(s, "b")} valueChanged={() => updateColor("b")}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
