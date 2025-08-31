import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data, palette } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart header="Country GDP" bindingX="country" selectionMode="Point" itemsSource={data} palette={palette}>
        <wjChart.FlexChartLegend position="Bottom"/>
        <wjChart.FlexChartSeries name="2014" binding="2014"/>
        <wjChart.FlexChartSeries name="2015" binding="2015"/>
        <wjChart.FlexChartSeries name="2016" binding="2016"/>
        <wjChartAnimate.FlexChartAnimation />
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
