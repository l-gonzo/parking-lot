import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data, palette } from './data';
function App() {
    const theChartRef = useRef(null);
    const initChart = useEvent((chart) => {
        chart.dataLabel.content = "{y}";
        theChartRef.current = chart;
    });
    return (<div className="container-fluid">
      <wjChart.FlexChart header="Temperature of New York" tooltipContent="" bindingX="month" chartType="SplineSymbols" itemsSource={data} initialized={initChart} palette={palette}>
        <wjChart.FlexChartLegend position="Right"/>
        <wjChart.FlexChartAxis wjProperty="axisY" title="Temperature(°C)"/>
        <wjChart.FlexChartSeries binding="low" name="Average Low"/>
        <wjChart.FlexChartSeries binding="high" name="Average High"/>
        <wjChart.FlexChartSeries binding="mean" name="Daily Mean"/>
        <wjChartAnimate.FlexChartAnimation animationMode="Series"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
