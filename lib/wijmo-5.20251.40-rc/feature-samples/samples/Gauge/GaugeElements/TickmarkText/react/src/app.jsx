import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { GaugeDirection } from '@mescius/wijmo.gauge';
import { ComboBox } from '@mescius/wijmo.react.input';
import { RadialGauge, LinearGauge } from '@mescius/wijmo.react.gauge';
import './app.css';
const startAngles = [-90, -45, 0, 45, 90];
const sweepAngles = [-360, -270, -180, -90, 90, 180, 270, 360];
const tickSpacings = [25, 50, 100, 200, 250];
const directions = ['Left', 'Right', 'Up', 'Down'];
function App() {
    const [startAngle, setStartAngle] = useState(startAngles[1]);
    const [sweepAngle, setSweepAngle] = useState(sweepAngles[6]);
    const [tickSpacing, setTickSpacing] = useState(tickSpacings[1]);
    const [direction, setDirection] = useState(GaugeDirection.Right);
    const isVertical = () => {
        return GaugeDirection[direction].match(/Up|Down/) != null;
    };
    const handleGaugeInitialized = (gauge) => {
        gauge.value = 100;
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <RadialGauge style={{ height: '200px' }} min={0} max={500} showTicks={true} showTickText={true} showText={'Value'} isReadOnly={false} startAngle={startAngle} sweepAngle={sweepAngle} tickSpacing={tickSpacing} initialized={handleGaugeInitialized}/>
        </div>
        <div className="col-xs-6">
          <label>
            startAngle{' '}
            <ComboBox itemsSource={startAngles} selectedItem={startAngle} selectedIndexChanged={(sender) => {
            setStartAngle(sender.selectedItem);
        }}>
            </ComboBox>
          </label>
          <label>
            sweepAngle{' '}
            <ComboBox itemsSource={sweepAngles} selectedItem={sweepAngle} selectedIndexChanged={(sender) => {
            setSweepAngle(sender.selectedItem);
        }}>
            </ComboBox>
          </label>
          <label>
            tickSpacing{' '}
            <ComboBox itemsSource={tickSpacings} selectedItem={tickSpacing} selectedIndexChanged={(sender) => {
            setTickSpacing(sender.selectedItem);
        }}>
            </ComboBox>
          </label>
        </div>
      </div>
      <div className="row">
        <div className={'col-xs-6' + (isVertical() ? ' vertical' : '')}>
          <LinearGauge min={0} max={500} showTicks={true} showTickText={true} isReadOnly={false} direction={direction} tickSpacing={tickSpacing} initialized={handleGaugeInitialized}/>
        </div>
        <div className="col-xs-6">
          <label>
            direction{' '}
            <ComboBox itemsSource={directions} selectedItem={GaugeDirection[direction]} selectedIndexChanged={(sender) => {
            const a = GaugeDirection[sender.selectedItem];
            setDirection(parseInt(a));
        }}>
            </ComboBox>
          </label>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
