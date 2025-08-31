import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as Chart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const tooltipContent = `<b>Country: </b>{country} <img src="resources/{country}.png" /></br>downloads: {downloads}</br>sales: {sales}`;
    return (<div className="container">
      <div className="form-group">
        <Chart.FlexChart bindingX="country" itemsSource={data} palette={palette}>
          <Chart.FlexChartLegend position="Bottom"/>
          <Chart.FlexChartSeries name="Sales" binding="sales" tooltipContent={tooltipContent}/>
          <Chart.FlexChartSeries name="Downloads" binding="downloads" tooltipContent={tooltipContent}/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
