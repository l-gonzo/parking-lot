import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data, palette } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart header="Climate of New York" bindingX="month" itemsSource={data} palette={palette}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartSeries name="Mean Temperature" binding="temperature"/>
        <wjChart.FlexChartSeries name="Average Precipitation" binding="precipitation" chartType="Line">
          <wjChart.FlexChartAxis wjProperty="axisY" position="Right" title="Average Precipitation (mm)" axisLine={true} min={0}/>
        </wjChart.FlexChartSeries>
        <wjChart.FlexChartAxis wjProperty="axisY" axisLine={true} origin={-10} title="Mean Temperature (°C)"/>
        <wjChartAnimate.FlexChartAnimation />
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
