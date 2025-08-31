import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart header="Balance of trade in 2015 ($Billions) of the United States" bindingX="product" itemsSource={data}>
        <wjChart.FlexChartLegend position="Bottom"/>
        <wjChart.FlexChartSeries name="Exports" binding="exports"/>
        <wjChart.FlexChartSeries name="Imports" binding="imports"/>
        <wjChart.FlexChartSeries name="Difference" binding="difference"/>
        <wjChartAnimate.FlexChartAnimation />
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
