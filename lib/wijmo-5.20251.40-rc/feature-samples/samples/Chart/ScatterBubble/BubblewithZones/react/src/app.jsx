import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as chart from '@mescius/wijmo.chart';
import * as wjChartAnnotation from '@mescius/wijmo.react.chart.annotation';
import './app.css';
import { data } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart chartType="Scatter" palette={chart.Palettes.light}>
        <wjChart.FlexChartAxis wjProperty="axisY" title="weight(kg)" min={40} max={120} axisLine={true} majorGrid={false} majorUnit={10}/>
        <wjChart.FlexChartAxis wjProperty="axisX" title="height(cm)" min={140} max={200} majorUnit={10} axisLine={true}/>
        <wjChart.FlexChartSeries name="Male" itemsSource={data[0]} bindingX="height" binding="weight"/>
        <wjChart.FlexChartSeries name="Female" itemsSource={data[1]} bindingX="height" binding="weight"/>
        <wjChartAnnotation.FlexChartAnnotationLayer>
          <wjChartAnnotation.FlexChartAnnotation type="Polygon" attachment="DataCoordinate" style={{ 'fill': 'red', 'opacity': 0.1 }}>
            <wjChart.FlexChartDataPoint wjProperty="points" x={147} y={105}/>
            <wjChart.FlexChartDataPoint wjProperty="points" x={183} y={105}/>
            <wjChart.FlexChartDataPoint wjProperty="points" x={183} y={42}/>
            <wjChart.FlexChartDataPoint wjProperty="points" x={147} y={42}/>
          </wjChartAnnotation.FlexChartAnnotation>
          <wjChartAnnotation.FlexChartAnnotation type="Polygon" attachment="DataCoordinate" style={{ 'fill': 'green', 'opacity': 0.1 }}>
            <wjChart.FlexChartDataPoint wjProperty="points" x={157} y={117}/>
            <wjChart.FlexChartDataPoint wjProperty="points" x={199} y={117}/>
            <wjChart.FlexChartDataPoint wjProperty="points" x={199} y={54}/>
            <wjChart.FlexChartDataPoint wjProperty="points" x={157} y={54}/>
          </wjChartAnnotation.FlexChartAnnotation>
        </wjChartAnnotation.FlexChartAnnotationLayer>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
