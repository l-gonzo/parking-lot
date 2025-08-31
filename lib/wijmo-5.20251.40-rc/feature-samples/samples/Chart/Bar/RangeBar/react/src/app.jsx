import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data, palette } from './data';
function App() {
    const initChart = useEvent((chart) => {
        chart.tooltip.content = tooltip;
    });
    const tooltip = (hti) => {
        let item = hti.item;
        return `Average Temperature</br>Month:${item.month} </br> High: ${item.high}°C, Low: ${item.low}°C`;
    };
    return (<div className="container-fluid">
      <wjChart.FlexChart header="Climate of New York" bindingX="month" initialized={initChart} itemsSource={data} palette={palette}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartSeries name="Temperature" binding="low,high"/>
        <wjChart.FlexChartAxis wjProperty="axisY" title="Temperature °C"/>
        <wjChartAnimate.FlexChartAnimation />
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
