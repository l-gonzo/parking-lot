import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as Chart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const tooltip = `<b>{date:MMM dd}</b><br/>
    <table>
    <tr><td>high</td><td>{high:c}</td><tr/>
    <tr><td>low</td><td>{low:c}</td><tr/>
    <tr><td>open</td><td>{open:c}</td><tr/>
    <tr><td>close</td><td>{close:c}</td><tr/>
    </table>`;
    return (<div className="container-fluid">
      <div className="form-group">
        <Chart.FlexChart bindingX="date" itemsSource={data} chartType="Candlestick" tooltipContent={tooltip} palette={palette}>
          <Chart.FlexChartSeries binding="high,low,open,close" name="Box Inc"/>
          <Chart.FlexChartLegend position="None"/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
