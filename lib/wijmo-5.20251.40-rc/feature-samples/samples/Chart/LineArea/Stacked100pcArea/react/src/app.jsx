import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import './app.css';
import { data, palette } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} bindingX="year" chartType="Area" stacking="Stacked100pc" palette={palette}>
        <wjChart.FlexChartAxis wjProperty="axisY" title="Populations"/>
        <wjChart.FlexChartSeries binding="africa" name="Africa"/>
        <wjChart.FlexChartSeries binding="oceania" name="Oceania"/>
        <wjChart.FlexChartSeries binding="asia" name="Asia"/>
        <wjChart.FlexChartSeries binding="europe" name="Europe"/>
        <wjChart.FlexChartSeries binding="southAmerica" name="South America"/>
        <wjChart.FlexChartSeries binding="northAmerica" name="North America"/>
        <wjChartAnimate.FlexChartAnimation />
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
