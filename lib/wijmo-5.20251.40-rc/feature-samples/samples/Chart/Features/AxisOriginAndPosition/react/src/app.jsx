import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as Chart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    return (<div className="container">
      <div className="form-group">
        <Chart.FlexChart palette={palette} itemsSource={data} chartType="Scatter" tooltipContent="" bindingX="x">
          <Chart.FlexChartAxis wjProperty="axisY" axisLine={true} majorGrid={false} origin={0} majorUnit={1} max={1} min={-1} labels={false}/>
          <Chart.FlexChartAxis wjProperty="axisX" axisLine={true} majorGrid={false} origin={0} majorUnit={1} max={1} min={-1} labels={false}/>
          <Chart.FlexChartLegend position="None"/>
          <Chart.FlexChartSeries name="data1" binding="y1"/>
          <Chart.FlexChartSeries name="data2" binding="y2"/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
