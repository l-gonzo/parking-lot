import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as Chart from '@mescius/wijmo.react.chart';
import './app.css';
import { data } from './data';
function App() {
    return (<div className="container-fluid">
        <Chart.FlexChart bindingX="htmlCountry" itemsSource={data} options={{ htmlText: true }} header={'Country <b>GDP</b>'} headerStyle={{ halign: 'left' }} footer={'Data Source: <a href="https://en.wikipedia.org/wiki/List_of_IMF_ranked_countries_by_GDP">Wikipedia</a>'} footerStyle={{ halign: 'left' }} palette={['rgba(102, 194, 164, 0.9)', 'rgba(35, 139, 69, 0.9)', 'rgba(0, 68, 27, 0.9)']} tooltipContent={'{country} {seriesName} <br> {value}'}>
          <Chart.FlexChartSeries name={'<span style="font-weight:bold;color:#66c2a4">2014</span>'} binding="2014"/>
          <Chart.FlexChartSeries name={'<span style="font-weight:bold;color:#238b45">2015</span>'} binding="2015"/>
          <Chart.FlexChartSeries name={'<span style="font-weight:bold;color:#00441b">2016</span>'} binding="2016"/>
        </Chart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
