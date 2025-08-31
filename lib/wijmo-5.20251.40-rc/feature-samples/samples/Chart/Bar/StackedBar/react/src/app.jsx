import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data, palette } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart header="Country GDP" chartType="Bar" bindingX="year" stacking="Stacked" itemsSource={data} palette={palette}>
        <wjChart.FlexChartLegend position="Bottom"/>
        <wjChart.FlexChartSeries name="US" binding="US"/>
        <wjChart.FlexChartSeries name="China" binding="China"/>
        <wjChart.FlexChartSeries name="Japan" binding="Japan"/>
        <wjChart.FlexChartSeries name="Germany" binding="Germany"/>
        <wjChart.FlexChartSeries name="UK" binding="UK"/>
        <wjChart.FlexChartSeries name="France" binding="France"/>
        <wjChart.FlexChartSeries name="India" binding="India"/>
        <wjChart.FlexChartSeries name="Italy" binding="Italy"/>
        <wjChart.FlexChartAxis wjProperty="axisY" reversed={true}/>
        <wjChartAnimate.FlexChartAnimation />
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
