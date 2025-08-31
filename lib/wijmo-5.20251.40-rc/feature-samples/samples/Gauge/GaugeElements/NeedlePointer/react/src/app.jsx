import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import { ShowText, NeedleLength, RadialGauge as rg } from '@mescius/wijmo.gauge';
import { ComboBox } from '@mescius/wijmo.react.input';
import { RadialGauge } from '@mescius/wijmo.react.gauge';
import './app.css';
const customNeedleElement1 = rg.createNeedleElement([
    { x: -35, y: 0 },
    { x: -35, y: 35 },
    { x: -30, y: 35 },
    { x: -20, y: 5 },
    { x: 60, y: 5 },
    { x: 100, y: 0 }
], 15);
const customNeedleElement2 = rg.createNeedleElement([
    { x: -10, y: 0 },
    { x: -10, y: 12 },
    { x: 0, y: 20 },
    { x: 35, y: 20 },
    { x: 50, y: 12 },
    { x: 10, y: 12 },
    { x: 10, y: 5 },
    { x: 80, y: 5 },
    { x: 100, y: 0 }
]);
const customNeedleElement3 = rg.createNeedleElement([
    { x: 40, y: 15 },
    { x: 90, y: 0 }
]);
function App() {
    const [state, setState] = useState({
        showText: ShowText.None,
        startAngles: [-90, -45, 0, 45, 90],
        startAngle: -45,
        sweepAngles: [-360, -270, -180, -90, 90, 180, 270, 360],
        sweepAngle: 270,
        tickSpacings: [20, 50, 100, 200, 250],
        tickSpacing: 50,
        needleShapes: 'None,Triangle,Diamond,Hexagon,Rectangle,Arrow,WideArrow,Pointer,WidePointer,Outer'.split(','),
        needleShape: 'Pointer',
        needleLengths: 'Outer,Middle,Inner'.split(','),
        needleLength: 'Middle'
    });
    const handleGaugeInitialized = (gauge) => {
        gauge.value = 100;
    };
    return (<div className="container-fluid">
      <p>Select one of the built-in needle shapes using the <b>needleShape</b> property:</p>
      <div className="row">
        <div className="col-xs-4">
          <label htmlFor="needle-shape">needleShape</label>
          <ComboBox itemsSource={state.needleShapes} text={state.needleShape} textChanged={useEvent((s) => setState(Object.assign(Object.assign({}, state), { needleShape: s.text, showText: s.text.match(/Outer|None/) ? ShowText.Value : ShowText.None })))}/>
          <br />
          <label htmlFor="needle-length">
            needleLength
          </label>
          <ComboBox itemsSource={state.needleLengths} text={state.needleLength} textChanged={useEvent((s) => setState(Object.assign(Object.assign({}, state), { needleLength: s.text })))}/>
          <br />
          <label htmlFor="start">
            startAngle
          </label>
          <ComboBox itemsSource={state.startAngles} selectedItem={state.startAngle} selectedIndexChanged={useEvent((s) => setState(Object.assign(Object.assign({}, state), { startAngle: s.selectedItem })))}/>
          <br />
          <label htmlFor="sweep">
            sweepAngle
          </label>
          <ComboBox itemsSource={state.sweepAngles} selectedItem={state.sweepAngle} selectedIndexChanged={useEvent((s) => setState(Object.assign(Object.assign({}, state), { sweepAngle: s.selectedItem })))}/>
          <br />
          <label htmlFor="spacing">
            tickSpacing
          </label>
          <ComboBox itemsSource={state.tickSpacings} selectedItem={state.tickSpacing} selectedIndexChanged={useEvent((s) => setState(Object.assign(Object.assign({}, state), { tickSpacing: s.selectedItem })))}/>
        </div>
        <div className="col-xs-4">
          <RadialGauge min={0} max={500} showText={state.showText} startAngle={state.startAngle} sweepAngle={state.sweepAngle} tickSpacing={state.tickSpacing} needleShape={state.needleShape} needleLength={state.needleLength} thickness={.2} showTicks={true} showTickText={true} isReadOnly={false} initialized={handleGaugeInitialized}/>
        </div>
      </div>

      <p>
        Or create custom needle shapes with the <b>createNeedleElement</b> method:
      </p>
      <div className="row">
        <div className="col-xs-4">
          <RadialGauge thickness={.2} showText={ShowText.None} min={0} max={500} startAngle={-45} sweepAngle={270} showTicks={true} showTickText={true} tickSpacing={50} isReadOnly={false} needleLength={NeedleLength.Inner} needleElement={customNeedleElement1} initialized={handleGaugeInitialized}/>
        </div>
        <div className="col-xs-4">
          <RadialGauge thickness={.2} showText={ShowText.None} min={0} max={500} startAngle={-45} sweepAngle={270} showTicks={true} showTickText={true} tickSpacing={50} isReadOnly={false} needleLength={NeedleLength.Inner} needleElement={customNeedleElement2} initialized={handleGaugeInitialized}/>
        </div>
        <div className="col-xs-4">
          <RadialGauge thickness={.2} showText={ShowText.Value} min={0} max={500} startAngle={-45} sweepAngle={270} showTicks={true} showTickText={true} tickSpacing={50} isReadOnly={false} needleLength={NeedleLength.Inner} needleElement={customNeedleElement3} initialized={handleGaugeInitialized}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
