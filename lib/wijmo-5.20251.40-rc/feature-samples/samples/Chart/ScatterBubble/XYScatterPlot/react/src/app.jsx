import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { getData } from './data';
function App() {
    const [series1] = useState(getData(50, 0, 3));
    const [series2] = useState(getData(40, 100, 12));
    const [series3] = useState(getData(30, -100, 24));
    const chartRef = useRef(null);
    const chartInitialized = useEvent((sender) => {
        chartRef.current = sender;
    });
    const changeAxisOrigin = useEvent((target) => {
        let origin = target.checked ? 0 : null;
        chartRef.current.axisX.origin = origin;
        chartRef.current.axisY.origin = origin;
    });
    return (<div className="container-fluid">
      <div className="form-check">
        <label htmlFor="axisOrigin">Set Axis Origin to Zero</label>
        <input id="axisOrigin" onClick={e => changeAxisOrigin(e.target)} type="checkbox" defaultChecked={false}/>
      </div>
      <wjChart.FlexChart chartType="Scatter" bindingX="x" initialized={chartInitialized}>
        <wjChart.FlexChartAxis wjProperty="axisY" axisLine={true}/>
        <wjChart.FlexChartSeries name="Experiment 1" itemsSource={series1} bindingX="x" binding="y"/>
        <wjChart.FlexChartSeries name="Experiment 2" itemsSource={series2} bindingX="x" binding="y"/>
        <wjChart.FlexChartSeries name="Experiment 3" itemsSource={series3} bindingX="x" binding="y"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
