import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as Chart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const [legendToggle, setLegendToggle] = useState(true);
    const legendToggleChanged = () => {
        setLegendToggle(!legendToggle);
    };
    return (<div className="container-fluid">
      <div className="form-group">
        Legend Toggle:
        <input id="legendToggle" type="checkbox" checked={legendToggle} onChange={legendToggleChanged}></input>

        <Chart.FlexChart legendToggle={legendToggle} bindingX="country" palette={palette} itemsSource={data}>
          <Chart.FlexChartSeries binding="2014" name="2014"/>
          <Chart.FlexChartSeries binding="2015" name="2015"/>
          <Chart.FlexChartSeries binding="2016" name="2016"/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
