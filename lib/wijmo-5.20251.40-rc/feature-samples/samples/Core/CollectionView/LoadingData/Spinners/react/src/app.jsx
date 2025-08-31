import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
import { getData } from './data';
function LoadingGridWithGif() {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);
    const loadData = () => {
        setLoading(true);
        getData((data) => {
            setData(data);
            setLoading(false);
        }, 3000);
    };
    return (<div key={Date.now()}>
      <button className="btn btn-primary" onClick={loadData}>
        Load Grid Using GIF Spinner
      </button>
      {loading
            ? <div className="spinner">
            <img src="resources/Rounded%20blocks.gif"/>
          </div>
            : <wjGrid.FlexGrid itemsSource={data}/>}
    </div>);
}
function LoadingGridWithGuage() {
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState(null);
    const guageRef = useRef(null);
    const intervalRef = useRef(null);
    const loadData = (sender) => {
        guageRef.current = sender;
        clearInterval(intervalRef.current);
        intervalRef.current = setInterval(() => {
            guageRef.current.value = (guageRef.current.value + 1) % 100;
        }, 50);
        getData((data) => {
            clearInterval(intervalRef.current);
            setData(data);
            setLoading(false);
        }, 3000);
    };
    return (<div key={Date.now()}>
      <button className="btn btn-primary" onClick={() => setLoading(true)}>
        Load Grid Using Gauge Spinner
      </button>
      {loading
            ? (<div><wjGauge.RadialGauge initialized={loadData} className="spinner" isAnimated={false} showText="None" sweepAngle={360} step={5} showTicks={true} value={0}>
            <wjGauge.Range wjProperty="face" color="transparent"/>
          </wjGauge.RadialGauge></div>)
            : <wjGrid.FlexGrid itemsSource={data}/>}
    </div>);
}
function App() {
    return (<div className="container-fluid">
      <h3>GIF Spinners</h3>
      <p>This example shows an animated GIF while the grid is loading:</p>
      <LoadingGridWithGif />
      <h3>Gauge Spinners</h3>
      <p>This example shows an animated RadialGauge while the grid is loading:</p>
      <LoadingGridWithGuage />
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
