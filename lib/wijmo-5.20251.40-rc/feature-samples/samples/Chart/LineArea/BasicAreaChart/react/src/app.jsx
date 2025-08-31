import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjCharts from '@mescius/wijmo.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} bindingX="Date" chartType="Area" palette={wjCharts.Palettes.cyborg}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartAxis wjProperty="axisX" labelAngle={-45}/>
        <wjChart.FlexChartAxis wjProperty="axisY" title="Temperature(°C)"/>
        <wjChart.FlexChartSeries binding="MeanTemp" name="Mean Temperature"/>
        <wjChartAnimate.FlexChartAnimation animationMode="Point"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
