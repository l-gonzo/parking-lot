import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartInteraction from '@mescius/wijmo.react.chart.interaction';
import { data, palette } from './data';
function App() {
    const chartRef = useRef(null);
    const onChartInitialized = useEvent((sender) => {
        chartRef.current = sender;
    });
    const rangeChanged = useEvent((sender) => {
        chartRef.current.axisX.min = sender.min;
        chartRef.current.axisX.max = sender.max;
    });
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} plotMargin="NaN 60 NaN 60" bindingX="date" chartType="Area" palette={palette} initialized={onChartInitialized}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartSeries binding="low,high,open,close" name="Alphabet Inc"/>
      </wjChart.FlexChart>
      <wjChart.FlexChart className="chart-selector" itemsSource={data} plotMargin="NaN 60 NaN 60" tooltipContent="" bindingX="date" chartType="Area" palette={palette}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartAxis wjProperty="axisX" position="None"/>
        <wjChart.FlexChartAxis wjProperty="axisY" position="None"/>
        <wjChart.FlexChartSeries binding="close" name="Alphabet Inc"/>
        <wjChartInteraction.FlexChartRangeSelector minScale={0.05} maxScale={0.75} rangeChanged={rangeChanged}/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
