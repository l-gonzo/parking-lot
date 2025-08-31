import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data, palette } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} bindingX="month" chartType="Line" header="Temperature of New York" palette={palette}>
        <wjChart.FlexChartLegend position="Bottom"/>
        <wjChart.FlexChartAxis wjProperty="axisY" title="Temperature(°C)"/>
        <wjChart.FlexChartSeries binding="low" name="Average Low"/>
        <wjChart.FlexChartSeries binding="high" name="Average High"/>
        <wjChart.FlexChartSeries binding="mean" name="Daily Mean"/>
        <wjChartAnimate.FlexChartAnimation animationMode="Point"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
