import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import { Color, animate } from '@mescius/wijmo';
import { InputColor } from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    const [clrStart, setClrStart] = useState('purple');
    const [clrEnd, setClrEnd] = useState('red');
    const [gradient, setGradient] = useState([]);
    const intervalRef = useRef(null);
    // update color start/end
    const setColor = (value, start) => {
        if (start) {
            setClrStart(value);
        }
        else {
            setClrEnd(value);
        }
    };
    // update color gradient and start color animation
    const interpolate = () => {
        let c1 = new Color(clrStart), c2 = new Color(clrEnd);
        // calculate new gradient
        let temp = [];
        for (let i = 0, cnt = 80; i < cnt; i++) {
            temp.push(Color.interpolate(c1, c2, i / cnt));
        }
        setGradient(temp);
        // animate the color
        let theColor = document.querySelector("#theColor");
        clearInterval(intervalRef.current);
        intervalRef.current = animate((pct) => {
            theColor.style.background = Color.interpolate(c1, c2, pct).toString();
        }, 2000);
    };
    // perform initial color animation
    useEffect(() => {
        interpolate();
    }, [clrStart, clrEnd]);
    return (<div className="container-fluid">
      <div>
        <InputColor value={clrStart} valueChanged={(s) => setColor(s.value, true)}/>
        <InputColor value={clrEnd} valueChanged={(s) => setColor(s.value, false)}/>
      </div>
      <table>
        <tr>
          {gradient.map((color, index) => {
            return <td style={{ backgroundColor: color }} key={index}>&nbsp;</td>;
        })}
        </tr>
      </table>
      <div id="theColor"></div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
