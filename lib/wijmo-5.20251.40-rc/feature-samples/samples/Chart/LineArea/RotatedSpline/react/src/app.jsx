import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { Palettes } from '@mescius/wijmo.chart';
import './app.css';
import { data } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} bindingX="month" chartType="SplineSymbols" rotated={true} header="Monthly Mean Temperature" palette={Palettes.Qualitative.Set2} tooltipContent="<b>{seriesName}</b><br>{value:n1}°C">
        <wjChart.FlexChartAxis wjProperty="axisX" format='n"°C"'/>
        <wjChart.FlexChartAxis wjProperty="axisY" reversed={true} majorGrid={false} minorGrid={true}/>
        <wjChart.FlexChartSeries binding="ny" name="New York 🗽" style={{ fill: 'white', strokeWidth: 1 }}/>
        <wjChart.FlexChartSeries binding="la" name="Los Angeles 🌴" style={{ fill: 'white', strokeWidth: 1 }}/>
        <wjChartAnimate.FlexChartAnimation animationMode="Point"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
