import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import './app.css';
import { data, palette } from './data';
function App() {
    const [interpolateNulls, setInterpolateNulls] = useState(false);
    const onCheckboxClick = (target) => {
        setInterpolateNulls(target.checked);
    };
    return (<div className="container-fluid">
      <div className="form-check">
        <label htmlFor="interpolateNulls" className="form-check-label">interpolateNulls:</label>
        <input id="interpolateNulls" type="checkbox" className="form-check-input" defaultChecked={false} onClick={e => onCheckboxClick(e.target)}/>
      </div>
      <wjChart.FlexChart itemsSource={data} header="24 Hours CPU Utilization and Temperature" bindingX="time" chartType="Line" interpolateNulls={interpolateNulls} palette={palette}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartSeries binding="utilization" name="Utilization(%)"/>
        <wjChart.FlexChartSeries binding="temperature" name="Temperature(°C)"/>
        <wjChartAnimate.FlexChartAnimation animationMode="Point"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
